import {
  Injectable,
  BadRequestException,
  ConflictException,
  InternalServerErrorException,
  NotFoundException,
  ForbiddenException,
  Logger,
} from '@nestjs/common';
import { Prisma } from '../generated/prisma/index.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateOrganizationDto } from './dto/create-organization.dto.js';
import { UpdateOrganizationDto } from './dto/update-organization.dto.js';
import { MailService } from '../mail/mail.service.js';
import { ReviewJoinRequestDto } from './dto/review-join-request.dto.js';
import {
  buildPaginatedResponse,
  getPaginationParams,
  type PaginationQuery,
} from '../common/utils/pagination.util.js';
import { TransferOwnershipDto } from './dto/transfer-ownership.dto.js';

type FindAllOrganizationsQuery = PaginationQuery & {
  search?: string;
};

@Injectable()
export class OrganizationsService {
  private readonly logger = new Logger(OrganizationsService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly mailService: MailService,
  ) {}

  private toSlug(input: string): string {
    return input
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  async create(userId: string, dto: CreateOrganizationDto) {
    const trimmedName = dto.name.trim();
    const baseSlug = this.toSlug(dto.slug || trimmedName);

    if (!trimmedName || !baseSlug) {
      throw new BadRequestException('Invalid organization name or slug.');
    }

    const existingMembership = await this.prisma.organizationMember.findFirst({
      where: { userId, status: { in: ['ACCEPTED', 'PENDING'] } },
      select: { id: true, status: true },
    });

    if (existingMembership) {
      throw new ConflictException(
        existingMembership.status === 'ACCEPTED'
          ? 'You are already a member of an organization. Leave your current organization before creating a new one.'
          : 'You already have a pending membership request. Cancel or resolve it before creating a new organization.',
      );
    }

    const duplicateOrg = await this.prisma.organization.findFirst({
      where: {
        OR: [
          { name: { equals: trimmedName, mode: 'insensitive' } },
          { slug: baseSlug },
        ],
      },
      select: { id: true, name: true, slug: true, status: true },
    });

    if (duplicateOrg) {
      throw new ConflictException(
        `An organization named ${duplicateOrg.name} already exists. Request to join as a member instead of creating a duplicate.`,
      );
    }

    try {
      const result = await this.prisma.$transaction(async (tx) => {
        const organization = await tx.organization.create({
          data: {
            name: trimmedName,
            slug: baseSlug,
            status: 'ACTIVE',
          },
        });

        const membership = await tx.organizationMember.create({
          data: {
            organizationId: organization.id,
            userId,
            role: 'OWNER',
            status: 'ACCEPTED',
          },
        });
        return { organization, membership };
      });

      return {
        message: 'Organization created successfully.',
        organization: result.organization,
        membership: result.membership,
      };
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'An organization with this name or slug already exists. Request to join it as a member instead.',
        );
      }
      throw new InternalServerErrorException('Failed to create organization.');
    }
  }

  async findAll(userId: string, query?: FindAllOrganizationsQuery) {
    const { page, limit, skip, take } = getPaginationParams(query);
    const normalizedSearch = query?.search?.trim();

    const where: Prisma.OrganizationWhereInput = {
      status: 'ACTIVE',
      ...(normalizedSearch
        ? {
            OR: [
              { name: { contains: normalizedSearch, mode: 'insensitive' } },
              { slug: { contains: normalizedSearch, mode: 'insensitive' } },
            ],
          }
        : {}),
    };

    const [total, organizations] = await Promise.all([
      this.prisma.organization.count({ where }),
      this.prisma.organization.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          name: true,
          slug: true,
          status: true,
          createdAt: true,
          _count: {
            select: {
              members: {
                where: { status: 'ACCEPTED' },
              },
            },
          },
          members: {
            where: { userId },
            orderBy: { createdAt: 'desc' },
            take: 1,
            select: {
              id: true,
              role: true,
              status: true,
            },
          },
        },
      }),
    ]);

    const items = organizations.map(({ members, _count, ...org }) => ({
      ...org,
      memberCount: _count.members,
      currentUserMembership: members[0] ?? null,
    }));

    return buildPaginatedResponse('organizations', items, total, page, limit);
  }

  async findOne(id: string, userId: string) {
    const [organization, actor] = await Promise.all([
      this.prisma.organization.findUnique({
        where: { id },
        select: {
          id: true,
          name: true,
          slug: true,
          status: true,
          createdAt: true,
          updatedAt: true,
          members: {
            select: {
              id: true,
              userId: true,
              role: true,
              status: true,
              createdAt: true,
              user: {
                select: {
                  id: true,
                  name: true,
                  email: true,
                  avatarUrl: true,
                },
              },
            },
          },
        },
      }),
      this.prisma.user.findUnique({
        where: { id: userId },
        select: { role: true },
      }),
    ]);

    if (!organization) {
      throw new NotFoundException('Organization not found.');
    }

    const currentUserMembership =
      organization.members.find((m) => m.userId === userId) ?? null;

    const canViewMembers =
      actor?.role === 'ADMIN' || currentUserMembership?.status === 'ACCEPTED';

    return {
      id: organization.id,
      name: organization.name,
      slug: organization.slug,
      status: organization.status,
      createdAt: organization.createdAt,
      updatedAt: organization.updatedAt,
      currentUserMembership,
      members: canViewMembers ? organization.members : [],
    };
  }

  async update(id: string, userId: string, dto: UpdateOrganizationDto) {
    const organization = await this.prisma.organization.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        slug: true,
        status: true,
        members: {
          where: { userId },
          select: { role: true, status: true },
        },
      },
    });

    if (!organization) {
      throw new NotFoundException('Organization not found.');
    }

    const membership = organization.members[0];

    if (
      !membership ||
      membership.status !== 'ACCEPTED' ||
      membership.role !== 'OWNER'
    ) {
      throw new ForbiddenException(
        'Only an active organization owner can update organization details.',
      );
    }

    const nextName =
      dto.name !== undefined ? dto.name.trim() : organization.name;

    const rawSlug =
      dto.slug !== undefined
        ? dto.slug.trim()
        : dto.name !== undefined
          ? this.toSlug(nextName)
          : organization.slug;

    const nextSlug = this.toSlug(rawSlug);

    if (!nextName || !nextSlug) {
      throw new BadRequestException('Invalid organization name or slug.');
    }

    const conflict = await this.prisma.organization.findFirst({
      where: {
        id: { not: id },
        OR: [
          { name: { equals: nextName, mode: 'insensitive' } },
          { slug: nextSlug },
        ],
      },
      select: { id: true, name: true },
    });

    if (conflict) {
      throw new ConflictException(
        `Another organization already uses the name or slug for ${conflict.name}.`,
      );
    }

    try {
      const updated = await this.prisma.organization.update({
        where: { id },
        data: {
          name: nextName,
          slug: nextSlug,
        },
      });

      return {
        message: 'Organization updated successfully.',
        organization: updated,
      };
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'Another organization already uses this name or slug.',
        );
      }
      throw new InternalServerErrorException('Failed to update organization.');
    }
  }

  async toggleStatus(id: string, userId: string) {
    const actor = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, role: true },
    });

    if (!actor || actor.role !== 'ADMIN') {
      throw new ForbiddenException(
        'Only a system administrator can toggle organization status.',
      );
    }

    const organization = await this.prisma.organization.findUnique({
      where: { id },
      select: { id: true, name: true, status: true },
    });

    if (!organization) {
      throw new NotFoundException('Organization not found.');
    }

    const nextStatus = organization.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';

    const updated = await this.prisma.organization.update({
      where: { id },
      data: { status: nextStatus },
    });

    return {
      message:
        nextStatus === 'INACTIVE'
          ? 'Organization deactivated successfully.'
          : 'Organization activated successfully.',
      organization: updated,
    };
  }

  async requestToJoin(organizationId: string, userId: string) {
    const [organization, requester, activeOrPendingMembership] =
      await Promise.all([
        this.prisma.organization.findUnique({
          where: { id: organizationId },
          select: {
            id: true,
            name: true,
            status: true,
            members: {
              where: { role: 'OWNER', status: 'ACCEPTED' },
              take: 1,
              select: {
                user: {
                  select: {
                    id: true,
                    name: true,
                    email: true,
                  },
                },
              },
            },
          },
        }),

        this.prisma.user.findUnique({
          where: { id: userId },
          select: { id: true, name: true, email: true },
        }),

        this.prisma.organizationMember.findFirst({
          where: {
            userId,
            status: { in: ['ACCEPTED', 'PENDING'] },
          },
          select: { userId: true, organizationId: true, status: true },
        }),
      ]);

    if (!organization) {
      throw new NotFoundException('Organization not found.');
    }

    if (organization.status !== 'ACTIVE') {
      throw new BadRequestException(
        'This organization is inactive and not accepting join requests.',
      );
    }

    if (!requester) {
      throw new NotFoundException('User not found.');
    }

    if (activeOrPendingMembership) {
      if (activeOrPendingMembership.organizationId === organizationId) {
        throw new ConflictException(
          activeOrPendingMembership.status === 'ACCEPTED'
            ? 'You are already a member of this organization.'
            : 'You already have a pending request to join this organization.',
        );
      }

      throw new ConflictException(
        activeOrPendingMembership.status === 'ACCEPTED'
          ? 'You are already a member of another organization. Leave your current organization before requesting to join a new one.'
          : 'You already have a pending membership request for another organization.',
      );
    }

    const existingRecordForThisOrg =
      await this.prisma.organizationMember.findFirst({
        where: { organizationId, userId },
        select: { id: true, status: true },
      });

    const membership = existingRecordForThisOrg
      ? await this.prisma.organizationMember.update({
          where: { id: existingRecordForThisOrg.id },
          data: {
            role: 'MEMBER',
            status: 'PENDING',
          },
        })
      : await this.prisma.organizationMember.create({
          data: {
            organizationId,
            userId,
            role: 'MEMBER',
            status: 'PENDING',
          },
        });

    const owner = organization.members[0]?.user;

    if (owner?.email) {
      try {
        await this.mailService.sendJoinRequestNotification({
          ownerEmail: owner.email,
          ownerName: owner.name,
          requesterName: requester.name || requester.email,
          requesterEmail: requester.email,
          organizationName: organization.name,
        });
      } catch (error) {
        this.logger.error(
          `Failed to send join request email to owner (${owner.name}) for organization (${organization.name}) `,
          error instanceof Error ? error.stack : String(error),
        );
      }
    }

    return {
      message: 'Membership request submitted successfully',
      membership,
    };
  }

  async reviewJoinRequest(
    organizationId: string,
    memberId: string,
    ownerUserId: string,
    dto: ReviewJoinRequestDto,
  ) {
    const organization = await this.prisma.organization.findUnique({
      where: { id: organizationId },
      select: {
        id: true,
        name: true,
        status: true,
        members: {
          where: { userId: ownerUserId },
          select: { role: true, status: true },
        },
      },
    });

    if (!organization) {
      throw new NotFoundException('Organization not found.');
    }

    const ownerMembership = organization.members[0];
    if (
      !ownerMembership ||
      ownerMembership.status !== 'ACCEPTED' ||
      ownerMembership.role !== 'OWNER'
    ) {
      throw new ForbiddenException(
        'Only an active organization owner can review join requests.',
      );
    }

    const targetMembership = await this.prisma.organizationMember.findFirst({
      where: {
        id: memberId,
        organizationId,
      },
      select: {
        id: true,
        userId: true,
        role: true,
        status: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    if (!targetMembership) {
      throw new NotFoundException(
        'Membership request not found in this organization.',
      );
    }

    if (targetMembership.status !== 'PENDING') {
      throw new BadRequestException(
        `Only PENDING join requests can be reviewed. Current status is ${targetMembership.status}.`,
      );
    }

    if (dto.status === 'ACCEPTED') {
      const alreadyAcceptedElsewhere =
        await this.prisma.organizationMember.findFirst({
          where: {
            userId: targetMembership.userId,
            status: 'ACCEPTED',
            organizationId: { not: organizationId },
          },
          select: { id: true },
        });

      if (alreadyAcceptedElsewhere) {
        throw new ConflictException(
          'This user is already an active member of another organization.',
        );
      }
    }

    const updatedMembership = await this.prisma.$transaction(async (tx) => {
      if (dto.status === 'ACCEPTED') {
        const alreadyAcceptedElsewhere = await tx.organizationMember.findFirst({
          where: {
            userId: targetMembership.userId,
            status: 'ACCEPTED',
            organizationId: { not: organizationId },
          },
          select: { id: true },
        });

        if (alreadyAcceptedElsewhere) {
          throw new ConflictException(
            'This user is already an active member of another organization.',
          );
        }
      }

      const result = await tx.organizationMember.updateMany({
        where: {
          id: targetMembership.id,
          organizationId,
          status: 'PENDING',
        },
        data: {
          status: dto.status,
        },
      });

      if (result.count === 0) {
        throw new ConflictException('This join request was already reviewed.');
      }

      return tx.organizationMember.findUniqueOrThrow({
        where: { id: targetMembership.id },
      });
    });

    if (targetMembership.user?.email) {
      try {
        await this.mailService.sendJoinRequestDecisionNotification({
          memberEmail: targetMembership.user.email,
          memberName: targetMembership.user.name,
          organizationName: organization.name,
          decision: dto.status,
        });
      } catch (err) {
        this.logger.error(
          `Failed to send ${dto.status.toLowerCase()} email to ${targetMembership.user.email} for org ${organization.id}`,
          err instanceof Error ? err.stack : String(err),
        );
      }
    }

    return {
      message:
        dto.status === 'ACCEPTED'
          ? 'Join request accepted successfully.'
          : 'Join request rejected.',
      membership: updatedMembership,
    };
  }

  async removeMember(
    organizationId: string,
    memberId: string,
    ownerUserId: string,
  ) {
    const organization = await this.prisma.organization.findUnique({
      where: { id: organizationId },
      select: {
        id: true,
        name: true,
        members: {
          where: {
            userId: ownerUserId,
          },
          select: {
            role: true,
            status: true,
            user: { select: { name: true } },
          },
        },
      },
    });

    if (!organization) {
      throw new NotFoundException('Organization not found.');
    }

    const ownerMembership = organization.members[0];
    if (
      !ownerMembership ||
      ownerMembership.status !== 'ACCEPTED' ||
      ownerMembership.role !== 'OWNER'
    ) {
      throw new ForbiddenException(
        'Only an active organization member can remove members.',
      );
    }

    const targetMembership = await this.prisma.organizationMember.findFirst({
      where: {
        id: memberId,
        organizationId,
      },
      select: {
        id: true,
        userId: true,
        organizationId: true,
        role: true,
        status: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    if (!targetMembership) {
      throw new NotFoundException('Member not found in this organization.');
    }

    if (
      targetMembership.userId === ownerUserId ||
      targetMembership.role === 'OWNER'
    ) {
      throw new ForbiddenException(
        'Organization owner cannot be removed via member removal.',
      );
    }

    await this.prisma.organizationMember.delete({
      where: { id: targetMembership.id },
    });

    if (targetMembership.user.email) {
      try {
        await this.mailService.sendMemberRemovalNotification({
          memberEmail: targetMembership.user.email,
          memberName: targetMembership.user.name,
          organizationName: organization.name,
          ownerName: ownerMembership.user?.name,
        });
      } catch (err) {
        this.logger.error(
          `Failed to send removal email to ${targetMembership.user.email} for org ${organization.id}`,
          err instanceof Error ? err.stack : String(err),
        );
      }
    }

    return {
      message: 'Member removed successfully.',
      removedMemberId: targetMembership.id,
    };
  }

  async leaveOrganization(organizationId: string, userId: string) {
    const organization = await this.prisma.organization.findUnique({
      where: { id: organizationId },
      select: {
        id: true,
        name: true,
      },
    });

    if (!organization) {
      throw new NotFoundException('Organization not found.');
    }

    const membership = await this.prisma.organizationMember.findFirst({
      where: {
        organizationId,
        userId,
        status: { in: ['ACCEPTED', 'PENDING'] },
      },
      select: { id: true, role: true, status: true },
    });

    if (!membership) {
      throw new NotFoundException(
        'You do not have an active or pending membership in this organization.',
      );
    }

    if (membership.role === 'OWNER' && membership.status === 'ACCEPTED') {
      throw new ForbiddenException(
        'As an organization owner, you cannot leave an organization. Kindly transfer the ownership to another organization member.',
      );
    }

    await this.prisma.organizationMember.delete({
      where: { id: membership.id },
    });

    return {
      message:
        membership.status === 'PENDING'
          ? 'Join request cancelled successfully'
          : 'Left organization successfully. You can now join another organization.',
    };
  }

  async toggleMemberRole(
    organizationId: string,
    memberId: string,
    actorId: string,
  ) {
    const organization = await this.prisma.organization.findUnique({
      where: { id: organizationId },
      select: {
        id: true,
        members: {
          where: { userId: actorId },
          select: {
            role: true,
            status: true,
          },
        },
      },
    });

    if (!organization) {
      throw new NotFoundException('Organization not found.');
    }

    const actorMembership = organization.members[0];
    if (
      !actorMembership ||
      actorMembership.status !== 'ACCEPTED' ||
      actorMembership.role !== 'OWNER'
    ) {
      throw new ForbiddenException(
        'Only an active organization owner can update member roles.',
      );
    }

    const targetMembership = await this.prisma.organizationMember.findFirst({
      where: { id: memberId, organizationId },
      select: {
        id: true,
        userId: true,
        role: true,
        status: true,
      },
    });

    if (!targetMembership) {
      throw new NotFoundException('Membership not found.');
    }

    if (targetMembership.userId === actorId) {
      throw new BadRequestException(
        'You cannot change your own membership role.',
      );
    }

    if (targetMembership.status !== 'ACCEPTED') {
      throw new BadRequestException(
        `Cannot toggle role for a member with status ${targetMembership.status.toLowerCase()}`,
      );
    }

    const nextRole = targetMembership.role === 'MEMBER' ? 'OWNER' : 'MEMBER';

    const updatedMembership = await this.prisma.organizationMember.update({
      where: { id: targetMembership.id },
      data: { role: nextRole },
    });

    return {
      message: `Member role updated to ${nextRole} successfully.`,
      membership: updatedMembership,
    };
  }

  async getMyMembership(userId: string) {
    const membership = await this.prisma.organizationMember.findFirst({
      where: { userId },
      orderBy: [{ status: 'asc' }, { createdAt: 'desc' }],
      select: {
        id: true,
        role: true,
        status: true,
        createdAt: true,
        organization: {
          select: {
            id: true,
            name: true,
            slug: true,
            status: true,
          },
        },
      },
    });

    const activeOrPending = await this.prisma.organizationMember.findFirst({
      where: {
        userId,
        status: { in: ['ACCEPTED', 'PENDING'] },
      },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        role: true,
        status: true,
        createdAt: true,
        organization: {
          select: {
            id: true,
            name: true,
            slug: true,
            status: true,
          },
        },
      },
    });

    const resolved = activeOrPending ?? membership ?? null;

    return {
      state: !resolved
        ? 'NONE'
        : resolved.status === 'ACCEPTED'
          ? 'MEMBER'
          : resolved.status, // 'PENDING' | 'REJECTED'
      membership: resolved,
    };
  }

  async getJoinRequests(
    organizationId: string,
    ownerUserId: string,
    statusFilter?: 'PENDING' | 'ACCEPTED' | 'REJECTED',
    query?: PaginationQuery,
  ) {
    const organization = await this.prisma.organization.findUnique({
      where: { id: organizationId },
      select: {
        id: true,
        members: {
          where: { userId: ownerUserId },
          select: { role: true, status: true },
        },
      },
    });

    if (!organization) {
      throw new NotFoundException('Organization not found.');
    }

    const ownerMembership = organization.members[0];
    if (
      !ownerMembership ||
      ownerMembership.status !== 'ACCEPTED' ||
      ownerMembership.role !== 'OWNER'
    ) {
      throw new ForbiddenException(
        'Only an active organization owner can view join requests.',
      );
    }

    const allowedStatuses = ['PENDING', 'ACCEPTED', 'REJECTED'] as const;
    if (statusFilter && !allowedStatuses.includes(statusFilter)) {
      throw new BadRequestException(
        'Invalid status filter. Use PENDING, ACCEPTED, or REJECTED.',
      );
    }

    const { page, limit, skip, take } = getPaginationParams(query);
    const where = {
      organizationId,
      role: 'MEMBER' as const,
      status: statusFilter ?? ('PENDING' as const),
    };

    const [total, requests] = await Promise.all([
      this.prisma.organizationMember.count({ where }),
      this.prisma.organizationMember.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          userId: true,
          role: true,
          status: true,
          createdAt: true,
          user: {
            select: {
              id: true,
              name: true,
              email: true,
              avatarUrl: true,
            },
          },
        },
      }),
    ]);

    return buildPaginatedResponse('requests', requests, total, page, limit);
  }

  async findAllForAdmin(userId: string, query?: PaginationQuery) {
    const actor = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, role: true },
    });

    if (!actor || actor.role !== 'ADMIN') {
      throw new ForbiddenException(
        'Only a system administrator can view all organizations.',
      );
    }

    const { page, limit, skip, take } = getPaginationParams(query);

    const [total, organizations] = await Promise.all([
      this.prisma.organization.count(),
      this.prisma.organization.findMany({
        skip,
        take,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          name: true,
          slug: true,
          status: true,
          createdAt: true,
          updatedAt: true,
          _count: {
            select: {
              members: {
                where: { status: 'ACCEPTED' },
              },
            },
          },
        },
      }),
    ]);

    const items = organizations.map(({ _count, ...org }) => ({
      ...org,
      memberCount: _count.members,
    }));

    return buildPaginatedResponse('organizations', items, total, page, limit);
  }

  async findOneForAdmin(id: string, userId: string) {
    const actor = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, role: true },
    });

    if (!actor || actor.role !== 'ADMIN') {
      throw new ForbiddenException(
        'Only a system administrator can view organization details.',
      );
    }

    const organization = await this.prisma.organization.findUnique({
      where: { id },
      include: {
        members: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
          orderBy: {
            createdAt: 'asc',
          },
        },
      },
    });

    if (!organization) {
      throw new NotFoundException(`Organization with ID: "${id}" not found.`);
    }

    return {
      message: 'Organization found successfully.',
      organization,
    };
  }

  async transferOwnership(
    organizationId: string,
    curretnOwnerId: string,
    dto: TransferOwnershipDto,
  ) {
    const organization = await this.prisma.organization.findUnique({
      where: { id: organizationId },
      select: {
        id: true,
        name: true,
        members: {
          where: { userId: curretnOwnerId },
          select: { id: true, role: true, status: true },
        },
      },
    });

    if (!organization) {
      throw new NotFoundException('Organization not found.');
    }

    const currentOwnerMembership = organization.members[0];
    if (
      !currentOwnerMembership ||
      currentOwnerMembership.status !== 'ACCEPTED' ||
      currentOwnerMembership.role !== 'OWNER'
    ) {
      throw new ForbiddenException(
        'Only an active organization owner can transfer organization ownership.',
      );
    }

    const targetMembership = await this.prisma.organizationMember.findFirst({
      where: { id: dto.targetMemberId, organizationId },
      select: { id: true, userId: true, role: true, status: true },
    });

    if (!targetMembership) {
      throw new NotFoundException(
        'Target member not found in this organization.',
      );
    }

    if (targetMembership.userId === curretnOwnerId) {
      throw new BadRequestException(
        'You are already owner of this organization.',
      );
    }

    if (targetMembership.status !== 'ACCEPTED') {
      throw new BadRequestException(
        'Ownership can only be transferred to an ACCEPTED member',
      );
    }

    const [updatedTarget, updatedCurrentOwner] = await this.prisma.$transaction(
      [
        this.prisma.organizationMember.update({
          where: { id: targetMembership.id },
          data: {
            role: 'OWNER',
          },
        }),
        this.prisma.organizationMember.update({
          where: { id: currentOwnerMembership.id },
          data: { role: 'MEMBER' },
        }),
      ],
    );

    return {
      message: 'Organization ownership transferred successfully.',
      newOwnerMembership: updatedTarget,
      previousOwnerMembership: updatedCurrentOwner,
    };
  }

  async getStats(organizationId: string, userId: string) {
    const [organization, actor] = await Promise.all([
      this.prisma.organization.findUnique({
        where: { id: organizationId },
        select: {
          id: true,
          members: {
            where: { userId },
            select: { role: true, status: true },
          },
        },
      }),
      this.prisma.user.findUnique({
        where: { id: userId },
        select: { id: true, role: true },
      }),
    ]);

    if (!organization) {
      throw new NotFoundException('Organization not found.');
    }

    const membership = organization.members[0];
    const isAllowed =
      actor?.role === 'ADMIN' || membership?.status === 'ACCEPTED';

    if (!isAllowed) {
      throw new ForbiddenException(
        'Only an active organization member or system administrator can view organization stats.',
      );
    }

    const [totalCampaigns, activeCampaigns, discoveredLeads, auditedRows] =
      await Promise.all([
        this.prisma.discoveryCampaign.count({
          where: { organizationId },
        }),
        this.prisma.discoveryCampaign.count({
          where: {
            organizationId,
            status: 'RUNNING',
          },
        }),
        this.prisma.discoveredListing.count({
          where: { organizationId },
        }),
        this.prisma.$queryRaw<Array<{ count: bigint }>>`
        SELECT COUNT(*)::bigint AS count
        FROM "DiscoveredListing"
        WHERE "organizationId" = ${organizationId}
          AND (
            (
              "rawPayload"->'lighthouse' IS NOT NULL
              AND "rawPayload"->'lighthouse'->>'auditedAt' IS NOT NULL
              AND "rawPayload"->'lighthouse'->>'error' IS NULL
            )
            OR (
              "rawPayload"->'playwrightSnapshot' IS NOT NULL
              AND "rawPayload"->'playwrightSnapshot'->>'auditedAt' IS NOT NULL
              AND "rawPayload"->'playwrightSnapshot'->>'error' IS NULL
            )
          )
      `,
      ]);

    return {
      organizationId,
      totalCampaigns,
      activeCampaigns,
      discoveredLeads,
      completedAudits: Number(auditedRows[0]?.count ?? 0),
    };
  }
}
