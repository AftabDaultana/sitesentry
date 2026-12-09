import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  OrganizationMembershipStatus,
  Prisma,
} from '../generated/prisma/index.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { QueryListingsDto } from './dto/query-listings.dto.js';
import { UpdateListingDto } from './dto/update-listing.dto.js';

@Injectable()
export class ListingsService {
  constructor(private readonly prisma: PrismaService) {}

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
              path: ['enrichment', 'shortlistCandidate'],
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
        orderBy: { createdAt: 'desc' },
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

    return listing;
  }

  async update(userId: string, id: string, dto: UpdateListingDto) {
    await this.findOne(userId, id);

    const data: Prisma.DiscoveredListingUpdateInput = {
      ...(dto.businessName !== undefined
        ? { businessName: dto.businessName.trim() }
        : {}),
      ...(dto.email !== undefined
        ? { email: dto.email ? dto.email.trim() : null }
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
}
