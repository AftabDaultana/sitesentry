import {
  Injectable,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateCampaignDto } from './dto/create-campaign.dto.js';

@Injectable()
export class CampaignsService {
  constructor(private readonly prisma: PrismaService) {}

  private async resolveOrganizationId(
    userId: string,
    requestedOrgId?: string,
  ): Promise<string> {
    if (requestedOrgId) {
      const member = await this.prisma.organizationMember.findUnique({
        where: {
          organizationId_userId: {
            organizationId: requestedOrgId,
            userId,
          },
        },
        include: {
          organization: {
            select: { status: true },
          },
        },
      });

      if (
        !member ||
        member.status !== 'ACCEPTED' ||
        member.organization.status !== 'ACTIVE'
      ) {
        throw new ForbiddenException(
          'You do not have active membership access to this organization',
        );
      }

      return requestedOrgId;
    }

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
    const organizationId = await this.resolveOrganizationId(
      userId,
      dto.organizationId,
    );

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

  async findAll(userId: string, requestedOrgId?: string) {
    const organizationId = await this.resolveOrganizationId(
      userId,
      requestedOrgId,
    );

    return this.prisma.discoveryCampaign.findMany({
      where: { organizationId },
      orderBy: { createdAt: 'desc' },
      include: {
        _count: {
          select: { discoveredListings: true },
        },
      },
    });
  }

  async findOne(userId: string, id: string, requestedOrgId?: string) {
    const organizationId = await this.resolveOrganizationId(
      userId,
      requestedOrgId,
    );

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
}
