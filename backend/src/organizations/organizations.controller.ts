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
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiCookieAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { OrganizationsService } from './organizations.service.js';
import type { Request } from 'express';
import { CreateOrganizationDto } from './dto/create-organization.dto.js';
import { UpdateOrganizationDto } from './dto/update-organization.dto.js';
import { Roles } from '../common/decorators/roles.decorator.js';
import { ReviewJoinRequestDto } from './dto/review-join-request.dto.js';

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
  async findAll(@Req() req: Request & { user?: any }) {
    const userId = req.user?.id ?? req.user?.sub;
    return this.organizationService.findAll(userId);
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get organization details by ID' })
  async findOne(@Param('id') id: string, @Req() req: Request & { user?: any }) {
    const userId = req.user?.id ?? req.user?.sub;
    return this.organizationService.findOne(id, userId);
  }

  @Patch(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'update organization details (OWNER only)' })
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
    @Req() req: Request & { user: any },
  ) {
    const userId = req.user?.id ?? req.user?.sub;
    return this.organizationService.toggleStatus(id, userId);
  }

  @Post(':id/join')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Request (or re-request to join an organization as MEMBER)',
  })
  async requestToJoin(
    @Param('id') id: string,
    @Req() req: Request & { user: any },
  ) {
    const userId = req.user?.id ?? req.user?.sub;

    return this.organizationService.requestToJoin(id, userId);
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
}
