import {
  ConflictException,
  Inject,
  Injectable,
  NotFoundException,
  Optional,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateCampaignDto } from './dto/create-campaign.dto.js';
import { DiscoverySourceType } from '../generated/prisma/index.js';
import { DISCOVERY_PROVIDER } from './discovery.tokens.js';
import { QueryCampaignsDto } from './dto/query-campaigns.dto.js';

export interface DiscoveredCandidate {
  businessName: string;
  websiteUrl?: string | null;
  sourceType?: DiscoverySourceType;
  sourceName?: string | null;
  directoryUrl?: string | null;
  email?: string | null;
  phone?: string | null;
  address?: string | null;
  rating?: number | null;
  reviewCount?: number | null;
  rawPayload?: unknown;
}

export interface DiscoveryProvider {
  search(params: {
    query: string;
    location?: string | null;
    niche?: string | null;
    maxResults: number;
  }): Promise<DiscoveredCandidate[]>;
}

@Injectable()
export class CampaignsService {
  constructor(
    private readonly prisma: PrismaService,
    @Optional()
    @Inject(DISCOVERY_PROVIDER)
    private readonly discoveryProvider?: DiscoveryProvider,
  ) {}

  private normalizeWebsiteUrl(url?: string | null): {
    websiteUrl: string | null;
    normalizedDomain: string | null;
  } {
    const trimmed = url?.trim();
    if (!trimmed) {
      return { websiteUrl: null, normalizedDomain: null };
    }

    const withProtocol = /^https?:\/\//i.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;

    try {
      const parsed = new URL(withProtocol);
      const normalizedDomain = parsed.hostname
        .replace(/^www\./i, '')
        .toLowerCase();

      if (!normalizedDomain) {
        return { websiteUrl: null, normalizedDomain: null };
      }

      return { websiteUrl: parsed.toString(), normalizedDomain };
    } catch (error) {
      return { websiteUrl: null, normalizedDomain: null };
    }
  }

  private async resolveOrganizationId(userId: string): Promise<string> {
    const acceptedMembership = await this.prisma.organizationMember.findFirst({
      where: {
        userId,
        status: 'ACCEPTED',
        organization: { status: 'ACTIVE' },
      },
      orderBy: { createdAt: 'asc' },
    });

    if (!acceptedMembership) {
      throw new NotFoundException(
        'No active organization membership found for the current user',
      );
    }

    return acceptedMembership.organizationId;
  }

  async create(userId: string, dto: CreateCampaignDto) {
    const organizationId = await this.resolveOrganizationId(userId);

    return this.prisma.discoveryCampaign.create({
      data: {
        organizationId,
        createdById: userId,
        name: dto.name.trim(),
        query: dto.query.trim(),
        location: dto.location?.trim() || null,
        niche: dto.niche?.trim() || null,
        maxResults: dto.maxResults ?? 20,
        status: 'DRAFT',
      },
    });
  }

  async findAll(userId: string, query?: QueryCampaignsDto) {
    const organizationId = await this.resolveOrganizationId(userId);
    const page = Math.max(1, Number(query?.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(query?.limit) || 10));
    const skip = (page - 1) * limit;

    const where = { organizationId };

    const [items, total] = await Promise.all([
      this.prisma.discoveryCampaign.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
        include: {
          _count: {
            select: { discoveredListings: true },
          },
        },
      }),
      this.prisma.discoveryCampaign.count({ where }),
    ]);

    const totalPages = Math.max(1, Math.ceil(total / limit));

    return {
      items,
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    };
  }

  async findOne(userId: string, id: string) {
    const organizationId = await this.resolveOrganizationId(userId);

    const campaign = await this.prisma.discoveryCampaign.findFirst({
      where: {
        id,
        organizationId,
      },
      include: {
        _count: {
          select: { discoveredListings: true },
        },
      },
    });

    if (!campaign) {
      throw new NotFoundException('Discovery campaign not found');
    }

    return campaign;
  }

  async run(userId: string, id: string) {
    const campaign = await this.findOne(userId, id);

    if (campaign.status === 'RUNNING') {
      throw new ConflictException('Campaign discovery is already running.');
    }

    const startedAt = new Date();

    await this.prisma.discoveryCampaign.update({
      where: { id: campaign.id },
      data: {
        status: 'RUNNING',
        startedAt,
        completedAt: null,
        errorMessage: null,
      },
    });

    try {
      const candidates = this.discoveryProvider
        ? await this.discoveryProvider.search({
            query: campaign.query,
            location: campaign.location,
            niche: campaign.niche,
            maxResults: campaign.maxResults,
          })
        : [];

      const existingListings = await this.prisma.discoveredListing.findMany({
        where: { organizationId: campaign.organizationId },
        select: {
          businessName: true,
          normalizedDomain: true,
          address: true,
        },
      });

      const seenDomains = new Set<string>(
        existingListings
          .map((item) => item.normalizedDomain)
          .filter((domain): domain is string => Boolean(domain)),
      );

      const seenFallbackKeys = new Set<string>(
        existingListings.map(
          (item) =>
            `${item.businessName.trim().toLowerCase()}::${(item.address ?? '').trim().toLowerCase()}`,
        ),
      );

      const recordsToCreate: Array<{
        organizationId: string;
        campaignId: string;
        businessName: string;
        websiteUrl: string | null;
        normalizedDomain: string | null;
        sourceType: DiscoverySourceType;
        sourceName: string | null;
        directoryUrl: string | null;
        email: string | null;
        phone: string | null;
        address: string | null;
        rating: number | null;
        reviewCount: number | null;
        rawPayload: object | undefined;
      }> = [];

      for (const candidate of candidates.slice(0, campaign.maxResults)) {
        const businessName = candidate.businessName?.trim();
        if (!businessName) continue;

        const { websiteUrl, normalizedDomain } = this.normalizeWebsiteUrl(
          candidate.websiteUrl,
        );
        const address = candidate.address?.trim() || null;
        const fallbackKey = `${businessName.toLowerCase()}::${(address ?? '').toLowerCase()}`;

        if (normalizedDomain) {
          if (seenDomains.has(normalizedDomain)) continue;
          seenDomains.add(normalizedDomain);
        } else {
          if (seenFallbackKeys.has(fallbackKey)) continue;
          seenFallbackKeys.add(fallbackKey);
        }

        recordsToCreate.push({
          organizationId: campaign.organizationId,
          campaignId: campaign.id,
          businessName,
          websiteUrl,
          normalizedDomain,
          sourceType: candidate.sourceType ?? 'SEARCH_ENGINE',
          sourceName: candidate.sourceName?.trim() || null,
          directoryUrl: candidate.directoryUrl?.trim() || null,
          email: candidate.email?.trim().toLowerCase() || null,
          phone: candidate.phone?.trim() || null,
          address,
          rating: candidate.rating ?? null,
          reviewCount: candidate.reviewCount ?? null,
          rawPayload:
            candidate.rawPayload !== undefined
              ? (candidate.rawPayload as object)
              : undefined,
        });
      }

      if (recordsToCreate.length > 0) {
        await this.prisma.discoveredListing.createMany({
          data: recordsToCreate,
        });
      }

      const totalListingsCount = await this.prisma.discoveredListing.count({
        where: { campaignId: campaign.id },
      });

      return this.prisma.discoveryCampaign.update({
        where: { id: campaign.id },
        data: {
          status: 'COMPLETED',
          resultsCount: totalListingsCount,
          completedAt: new Date(),
          errorMessage: null,
        },
        include: {
          _count: {
            select: { discoveredListings: true },
          },
        },
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Discovery execution failed';

      await this.prisma.discoveryCampaign.update({
        where: { id: campaign.id },
        data: {
          status: 'FAILED',
          completedAt: new Date(),
          errorMessage: message.slice(0, 500),
        },
      });

      throw error;
    }
  }
}
