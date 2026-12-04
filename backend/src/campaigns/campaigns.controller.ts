import {
  Controller,
  Body,
  Req,
  Post,
  Get,
  Param,
  ParseUUIDPipe,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Request } from 'express';
import { CampaignsService } from './campaigns.service.js';
import { ApiOperation } from '@nestjs/swagger';
import { CreateCampaignDto } from './dto/create-campaign.dto.js';

interface AuthenticatedRequest extends Request {
  user: {
    id: string;
  };
}

@UseGuards(AuthGuard('jwt'))
@Controller('campaigns')
export class CampaignsController {
  constructor(private readonly campaignsService: CampaignsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Create a discovery campaign for the user organization',
  })
  async create(
    @Req() req: AuthenticatedRequest,
    @Body() createCampaignDto: CreateCampaignDto,
  ) {
    return this.campaignsService.create(req.user.id, createCampaignDto);
  }

  @Get()
  @ApiOperation({
    summary: 'List discovery campaigns for the user organization',
  })
  async findAll(@Req() req: AuthenticatedRequest) {
    return this.campaignsService.findAll(req.user.id);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get a discovery campaign by ID within the user organization',
  })
  async findOne(
    @Req() req: AuthenticatedRequest,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.campaignsService.findOne(req.user.id, id);
  }
}
