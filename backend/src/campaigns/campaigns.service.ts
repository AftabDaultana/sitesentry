import {
  Injectable,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateCampeignDto } from './dto/create-campaign.dto.js';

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
      });

      if (!member) {
        throw new ForbiddenException(
          'You do not have access to this organization',
        );
      }

      return requestedOrgId;
    }

    const firstMembership = await this.prisma.organizationMember.findFirst({
      where: { userId },
      orderBy: { createdAt: 'asc' },
    });

    if (!firstMembership) {
      throw new NotFoundException('No organization found for the current user');
    }

    return firstMembership.organizationId;
  }

  async create(userId: string, dto: CreateCampeignDto) {
    const organizationId = await this.resolveOrganizationId(
      userId,
      dto.organizationId,
    );

    return this.prisma.discoveryCampaign.create({
      data: {
        organizationId,
        createdById: userId,
        name: dto.name,
        query: dto.query,
        location: dto.location,
        niche: dto.niche,
        maxResults: dto.maxResults ?? 20,
      },
    });
  }
}
