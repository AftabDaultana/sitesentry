import {
  Controller,
  Body,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  UseGuards,
  Get,
  Param,
  Patch,
  Delete,
  Query,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiCookieAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import type { Request } from 'express';
import { OrganizationsService } from './organizations.service.js';
import { CreateOrganizationDto } from './dto/create-organization.dto.js';
import { UpdateOrganizationDto } from './dto/update-organization.dto.js';
import { Roles } from '../common/decorators/roles.decorator.js';
import { ReviewJoinRequestDto } from './dto/review-join-request.dto.js';
import { TransferOwnershipDto } from './dto/transfer-ownership.dto.js';

@ApiTags('Organizations')
@Controller('organizations')
@UseGuards(AuthGuard('jwt'))
@ApiCookieAuth()
export class OrganizationsController {
  constructor(private readonly organizationService: OrganizationsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Create a new organization and assign creator as OWNER.',
  })
  async create(
    @Req() req: Request & { user?: any },
    @Body() dto: CreateOrganizationDto,
  ) {
    const userId = req.user?.id ?? req.user?.sub;
    return this.organizationService.create(userId, dto);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'List active organizations and current user membership state',
  })
  async findAll(
    @Req() req: Request & { user?: any },
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('search') search?: string,
  ) {
    const userId = req.user?.id ?? req.user?.sub;
    return this.organizationService.findAll(userId, { page, limit, search });
  }

  @Get('me')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get current user membership state and organization summary',
  })
  async getMyMembership(@Req() req: Request & { user?: any }) {
    return this.organizationService.getMyMembership(req.user.id);
  }

  @Get('admin/all')
  @HttpCode(HttpStatus.OK)
  @Roles('ADMIN')
  @ApiOperation({
    summary: 'List all organizations including INACTIVE (System Admin only)',
  })
  async findAllForAdmin(
    @Req() req: Request & { user?: any },
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    return this.organizationService.findAllForAdmin(req.user.id, {
      page,
      limit,
    });
  }

  @Get(':id/admin')
  @HttpCode(HttpStatus.OK)
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Get Organization details by ID (ADMIN only)' })
  async findOneForAdmin(
    @Param('id') id: string,
    @Req() req: Request & { user?: any },
  ) {
    const userId = req.user?.id ?? req.user?.sub;
    return this.organizationService.findOneForAdmin(id, userId);
  }

  @Get(':id/stats')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary:
      'Get campaign, lead, and completed audit counts for an organization',
  })
  async getStats(
    @Param('id') id: string,
    @Req() req: Request & { user?: any },
  ) {
    const userId = req.user?.id ?? req.user?.sub;
    return this.organizationService.getStats(id, userId);
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get organization details by ID' })
  async findOne(@Param('id') id: string, @Req() req: Request & { user?: any }) {
    const userId = req.user?.id ?? req.user?.sub;
    return this.organizationService.findOne(id, userId);
  }

  @Get(':id/join-requests')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'List join requests for an organization (OWNER only)',
  })
  async getJoinRequests(
    @Param('id') id: string,
    @Query('status') status: string | undefined,
    @Query('page') page: string | undefined,
    @Query('limit') limit: string | undefined,
    @Req() req: Request & { user?: any },
  ) {
    const userId = req.user?.id ?? req.user?.sub;
    const normalizedStatus =
      status === 'PENDING' || status === 'ACCEPTED' || status === 'REJECTED'
        ? status
        : undefined;
    return this.organizationService.getJoinRequests(
      id,
      userId,
      normalizedStatus,
      { page, limit },
    );
  }

  @Patch(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update organization details (OWNER only)' })
  async update(
    @Param('id') id: string,
    @Req() req: Request & { user?: any },
    @Body() dto: UpdateOrganizationDto,
  ) {
    const userId = req.user?.id ?? req.user?.sub;
    return this.organizationService.update(id, userId, dto);
  }

  @Patch(':id/status')
  @HttpCode(HttpStatus.OK)
  @Roles('ADMIN')
  @ApiOperation({
    summary:
      'Toggle organization status between ACTIVE and INACTIVE (System Admin only)',
  })
  async toggleStatus(
    @Param('id') id: string,
    @Req() req: Request & { user?: any },
  ) {
    const userId = req.user?.id ?? req.user?.sub;
    return this.organizationService.toggleStatus(id, userId);
  }

  @Post(':id/join')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Request or re-request to join an organization as MEMBER',
  })
  async requestToJoin(
    @Param('id') id: string,
    @Req() req: Request & { user?: any },
  ) {
    const userId = req.user?.id ?? req.user?.sub;
    return this.organizationService.requestToJoin(id, userId);
  }

  @Post(':id/leave')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Leave an organization or cancel a pending join request',
  })
  async leaveOrganization(
    @Param('id') id: string,
    @Req() req: Request & { user?: any },
  ) {
    return this.organizationService.leaveOrganization(id, req.user.id);
  }

  @Patch(':id/members/:memberId/review')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Accept or reject a pending membership request (OWNER only)',
  })
  async reviewJoinRequest(
    @Param('id') id: string,
    @Param('memberId') memberId: string,
    @Req() req: Request & { user?: any },
    @Body() dto: ReviewJoinRequestDto,
  ) {
    return this.organizationService.reviewJoinRequest(
      id,
      memberId,
      req.user.id,
      dto,
    );
  }

  @Patch(':id/members/:memberId/role')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Toggle a member role between MEMBER and OWNER (OWNER only)',
  })
  async toggleMemberRole(
    @Param('id') id: string,
    @Param('memberId') memberId: string,
    @Req() req: Request & { user?: any },
  ) {
    return this.organizationService.toggleMemberRole(id, memberId, req.user.id);
  }

  @Delete(':id/members/:memberId')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary:
      'Remove member from an organization and notify them via email (OWNER only)',
  })
  async removeMember(
    @Param('id') id: string,
    @Param('memberId') memberId: string,
    @Req() req: Request & { user?: any },
  ) {
    return this.organizationService.removeMember(id, memberId, req.user.id);
  }

  @Post(':id/transfer-ownership')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary:
      'Transfer organization ownership to another ACCEPTED member (OWNER only)',
  })
  async transferOwnership(
    @Param('id') id: string,
    @Req() req: Request & { user?: any },
    @Body() dto: TransferOwnershipDto,
  ) {
    return this.organizationService.transferOwnership(id, req.user.id, dto);
  }
}
