import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  DiscoverySourceType,
  OrganizationMembershipStatus,
  Prisma,
} from '../generated/prisma/index.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { QueryListingsDto } from './dto/query-listings.dto.js';
import { UpdateListingDto } from './dto/update-listing.dto.js';
import { PlaywrightAuditService } from './playwright-audit.service.js';
import { CreateListingDto } from './dto/create-listing.dto.js';

@Injectable()
export class ListingsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly playwrightAuditService: PlaywrightAuditService,
  ) {}

  private async getActiveOrganizationId(userId: string): Promise<string> {
    const membership = await this.prisma.organizationMember.findFirst({
      where: {
        userId,
        status: OrganizationMembershipStatus.ACCEPTED,
        organization: { status: 'ACTIVE' },
      },
      select: { organizationId: true },
    });

    if (!membership) {
      throw new ForbiddenException(
        'You must belong to an active organization to access listings',
      );
    }

    return membership.organizationId;
  }

  private normalizeDomain(url: string): string | null {
    const trimmed = url.trim();
    if (!trimmed) {
      return null;
    }

    const withProtocol = /^https?:\/\//i.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;

    try {
      const { hostname } = new URL(withProtocol);
      const normalized = hostname.replace(/^www\./i, '').toLowerCase();
      return normalized || null;
    } catch {
      return null;
    }
  }

  private extractAuditSections(rawPayload: unknown) {
    const payload =
      rawPayload && typeof rawPayload === 'object'
        ? (rawPayload as Record<string, unknown>)
        : {};

    const shortlist =
      payload.shortlist && typeof payload.shortlist === 'object'
        ? (payload.shortlist as Record<string, unknown>)
        : null;

    const lighthouse =
      payload.lighthouse && typeof payload.lighthouse === 'object'
        ? (payload.lighthouse as Record<string, unknown>)
        : null;

    const enrichment =
      payload.enrichment && typeof payload.enrichment === 'object'
        ? (payload.enrichment as Record<string, unknown>)
        : null;

    const playwrightSnapshot =
      payload.playwrightSnapshot &&
      typeof payload.playwrightSnapshot === 'object'
        ? (payload.playwrightSnapshot as Record<string, unknown>)
        : null;

    const isShortlisted =
      shortlist?.isShortlisted === true ||
      enrichment?.shortlistCandidate === true;

    return {
      isShortlisted,
      shortlist,
      lighthouse,
      enrichment,
      playwrightSnapshot,
    };
  }

  async create(userId: string, dto: CreateListingDto) {
    const organizationId = await this.getActiveOrganizationId(userId);

    const campaign = await this.prisma.discoveryCampaign.findFirst({
      where: {
        id: dto.campaignId,
        organizationId,
      },
      select: { id: true },
    });

    if (!campaign) {
      throw new NotFoundException('Discovery campaign not found');
    }

    const trimmedUrl = dto.websiteUrl?.trim() || null;
    const websiteUrl = trimmedUrl
      ? /^https?:\/\//i.test(trimmedUrl)
        ? trimmedUrl
        : `https://${trimmedUrl}`
      : null;

    return this.prisma.discoveredListing.create({
      data: {
        organizationId,
        campaignId: campaign.id,
        sourceType: DiscoverySourceType.MANUAL,
        businessName: dto.businessName.trim(),
        websiteUrl,
        normalizedDomain: websiteUrl ? this.normalizeDomain(websiteUrl) : null,
        email: dto.email?.trim().toLowerCase() || null,
        phone: dto.phone?.trim() || null,
        address: dto.address?.trim() || null,
      },
      include: {
        campaign: {
          select: {
            id: true,
            name: true,
            location: true,
            niche: true,
          },
        },
      },
    });
  }

  async findAll(userId: string, query: QueryListingsDto) {
    const organizationId = await this.getActiveOrganizationId(userId);
    const { campaignId, sourceType, shortlistedOnly, search, page, limit } =
      query;
    const skip = (page - 1) * limit;

    const where: Prisma.DiscoveredListingWhereInput = {
      organizationId,
      ...(campaignId ? { campaignId } : {}),
      ...(sourceType ? { sourceType } : {}),
      ...(shortlistedOnly
        ? {
            rawPayload: {
              path: ['shortlist', 'isShortlisted'],
              equals: true,
            },
          }
        : {}),
      ...(search?.trim()
        ? {
            OR: [
              {
                businessName: {
                  contains: search.trim(),
                  mode: 'insensitive',
                },
              },
              {
                websiteUrl: {
                  contains: search.trim(),
                  mode: 'insensitive',
                },
              },
              {
                email: {
                  contains: search.trim(),
                  mode: 'insensitive',
                },
              },
              {
                address: {
                  contains: search.trim(),
                  mode: 'insensitive',
                },
              },
            ],
          }
        : {}),
    };

    const [items, total] = await this.prisma.$transaction([
      this.prisma.discoveredListing.findMany({
        where,
        skip,
        take: limit,
        orderBy: [{ createdAt: 'desc' }, { id: 'asc' }],
        include: {
          campaign: {
            select: {
              id: true,
              name: true,
              location: true,
              niche: true,
            },
          },
        },
      }),
      this.prisma.discoveredListing.count({ where }),
    ]);

    return {
      items,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(userId: string, id: string) {
    const organizationId = await this.getActiveOrganizationId(userId);

    const listing = await this.prisma.discoveredListing.findFirst({
      where: { id, organizationId },
      include: {
        campaign: {
          select: {
            id: true,
            name: true,
            query: true,
            location: true,
            niche: true,
          },
        },
      },
    });

    if (!listing) {
      throw new NotFoundException('Discovered listing not found');
    }

    const sections = this.extractAuditSections(listing.rawPayload);

    return {
      ...listing,
      isShortlisted: sections.isShortlisted,
      shortlist: sections.shortlist,
      lighthouse: sections.lighthouse,
      enrichment: sections.enrichment,
      playwrightSnapshot: sections.playwrightSnapshot,
    };
  }

  async getAuditDetails(userId: string, id: string) {
    const organizationId = await this.getActiveOrganizationId(userId);

    const listing = await this.prisma.discoveredListing.findFirst({
      where: { id, organizationId },
      select: {
        id: true,
        businessName: true,
        websiteUrl: true,
        normalizedDomain: true,
        campaignId: true,
        rawPayload: true,
        updatedAt: true,
      },
    });

    if (!listing) {
      throw new NotFoundException('Discovered listing not found');
    }

    const sections = this.extractAuditSections(listing.rawPayload);

    return {
      listingId: listing.id,
      campaignId: listing.campaignId,
      businessName: listing.businessName,
      websiteUrl: listing.websiteUrl,
      normalizedDomain: listing.normalizedDomain,
      isShortlisted: sections.isShortlisted,
      shortlist: sections.shortlist,
      lighthouse: sections.lighthouse,
      enrichment: sections.enrichment,
      playwrightSnapshot: sections.playwrightSnapshot,
      updatedAt: listing.updatedAt,
    };
  }

  async update(userId: string, id: string, dto: UpdateListingDto) {
    await this.findOne(userId, id);

    const data: Prisma.DiscoveredListingUpdateInput = {
      ...(dto.businessName !== undefined
        ? { businessName: dto.businessName.trim() }
        : {}),
      ...(dto.email !== undefined
        ? { email: dto.email ? dto.email.trim().toLowerCase() : null }
        : {}),
      ...(dto.phone !== undefined
        ? { phone: dto.phone ? dto.phone.trim() : null }
        : {}),
      ...(dto.address !== undefined
        ? { address: dto.address ? dto.address.trim() : null }
        : {}),
      ...(dto.websiteUrl !== undefined
        ? {
            websiteUrl: dto.websiteUrl ? dto.websiteUrl.trim() : null,
            normalizedDomain: dto.websiteUrl
              ? this.normalizeDomain(dto.websiteUrl)
              : null,
          }
        : {}),
    };

    return this.prisma.discoveredListing.update({
      where: { id },
      data,
      include: {
        campaign: {
          select: {
            id: true,
            name: true,
            location: true,
            niche: true,
          },
        },
      },
    });
  }

  async getPlaywrightScreenshot(
    userId: string,
    id: string,
    viewport: string,
  ): Promise<{ buffer: Buffer; contentType: string }> {
    if (viewport !== 'desktop' && viewport !== 'mobile') {
      throw new BadRequestException(
        'Viewport must be either "desktop" or "mobile"',
      );
    }

    const organizationId = await this.getActiveOrganizationId(userId);

    const listing = await this.prisma.discoveredListing.findFirst({
      where: { id, organizationId },
      select: { id: true, rawPayload: true },
    });

    if (!listing) {
      throw new NotFoundException('Discovered listing not found');
    }

    const sections = this.extractAuditSections(listing.rawPayload);
    const snapshot = sections.playwrightSnapshot as {
      screenshots?: {
        desktop?: { bucket?: string; objectKey?: string; contentType?: string };
        mobile?: { bucket?: string; objectKey?: string; contentType?: string };
      };
    } | null;

    const shot = snapshot?.screenshots?.[viewport];
    if (!shot?.bucket || !shot?.objectKey) {
      throw new NotFoundException(
        `No ${viewport} screenshot found for this listing`,
      );
    }

    const buffer = await this.playwrightAuditService.getScreenshotBuffer(
      shot.bucket,
      shot.objectKey,
    );

    return {
      buffer,
      contentType: shot.contentType || 'image/png',
    };
  }
}
