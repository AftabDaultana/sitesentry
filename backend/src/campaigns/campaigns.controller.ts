import {
  Controller,
  Body,
  Req,
  Post,
  Get,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Request } from 'express';
import { CampaignsService } from './campaigns.service.js';
import { ApiOperation } from '@nestjs/swagger';
import { CreateCampeignDto } from './dto/create-campaign.dto.js';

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
    @Body() createCampaignDto: CreateCampeignDto,
  ) {
    return this.campaignsService.create(req.user.id, createCampaignDto);
  }
}
