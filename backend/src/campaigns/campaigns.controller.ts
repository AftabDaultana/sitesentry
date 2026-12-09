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
  Query,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Request } from 'express';
import { CampaignsService } from './campaigns.service.js';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateCampaignDto } from './dto/create-campaign.dto.js';
import { EnrichmentService } from '../listings/enrichment.service.js';
import { LighthouseAuditService } from '../listings/lighthouse-audit.service.js';
import { QueryCampaignsDto } from './dto/query-campaigns.dto.js';

interface AuthenticatedRequest extends Request {
  user: {
    id: string;
  };
}

@UseGuards(AuthGuard('jwt'))
@ApiTags('Campaigns')
@Controller('campaigns')
export class CampaignsController {
  constructor(
    private readonly campaignsService: CampaignsService,
    private readonly enrichmentService: EnrichmentService,
    private readonly lighthouseAuditService: LighthouseAuditService,
  ) {}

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
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'List discovery campaigns for the user organization',
  })
  async findAll(
    @Req() req: AuthenticatedRequest,
    @Query() query: QueryCampaignsDto,
  ) {
    return this.campaignsService.findAll(req.user.id, query);
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get a discovery campaign by ID within the user organization',
  })
  async findOne(
    @Req() req: AuthenticatedRequest,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.campaignsService.findOne(req.user.id, id);
  }

  @Post(':id/run')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Execute a discovery campaign and presist existing campaigns',
  })
  async run(
    @Req() req: AuthenticatedRequest,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    const userId = req.user.id;
    return this.campaignsService.run(userId, id);
  }

  @Post(':id/enrich')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Batch-enrich all discovered listings in a campaign',
  })
  enrichCampaign(
    @Req() req: AuthenticatedRequest,
    @Param('id', ParseUUIDPipe) id: string,
    @Query('force') force?: string,
  ) {
    return this.enrichmentService.enrichCampaign(
      req.user.id,
      id,
      force === 'true',
    );
  }

  @Post(':id/audit')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Run batch Lighthouse audits across a campaign',
  })
  auditCampaign(
    @Req() req: AuthenticatedRequest,
    @Param('id', new ParseUUIDPipe()) id: string,
    @Query('force') force?: string,
  ) {
    return this.lighthouseAuditService.auditCampaign(
      req.user.id,
      id,
      force === 'true',
    );
  }

  @Get(':id/lighthouse')
  @ApiOperation({
    summary: 'Get Lighthouse audit results and averages for a campaign',
  })
  @HttpCode(HttpStatus.OK)
  getLighthouse(
    @Req() req: AuthenticatedRequest,
    @Param('id', new ParseUUIDPipe()) id: string,
  ) {
    return this.lighthouseAuditService.getCampaignLighthouse(req.user.id, id);
  }
}
