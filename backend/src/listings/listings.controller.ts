import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import type { Response } from 'express';
import {
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { QueryListingsDto } from './dto/query-listings.dto.js';
import { UpdateListingDto } from './dto/update-listing.dto.js';
import { ManualPsiAuditDto } from './dto/manual-psi-audit.dto.js';
import { ListingsService } from './listings.service.js';
import { EnrichmentService } from './enrichment.service.js';
import { LighthouseAuditService } from './lighthouse-audit.service.js';
import { PlaywrightAuditService } from './playwright-audit.service.js';
import { BatchAuditListingsDto } from './dto/batch-audit.dto.js';
import { CreateListingDto } from './dto/create-listing.dto.js';

interface AuthenticatedRequest {
  user: {
    id: string;
  };
}

@ApiTags('Listings')
@Controller('listings')
@UseGuards(AuthGuard('jwt'))
export class ListingsController {
  constructor(
    private readonly listingsService: ListingsService,
    private readonly enrichmentService: EnrichmentService,
    private readonly lighthouseAuditService: LighthouseAuditService,
    private readonly playwrightAuditService: PlaywrightAuditService,
  ) {}

  @Post()
  @ApiOperation({
    summary: 'Create a discovered listing manually',
  })
  @ApiBody({ type: CreateListingDto })
  @ApiResponse({
    status: 201,
    description: 'Discovered listing created successfully.',
  })
  @ApiResponse({
    status: 404,
    description: 'Discovery campaign not found in active organization.',
  })
  create(@Req() req: AuthenticatedRequest, @Body() dto: CreateListingDto) {
    return this.listingsService.create(req.user.id, dto);
  }

  @Get()
  @ApiOperation({
    summary: 'List discovered business leads',
  })
  @ApiResponse({
    status: 200,
    description:
      'Paginated list of discovered listings retrieved successfully.',
  })
  @ApiResponse({
    status: 403,
    description: 'User does not belong to an active organization.',
  })
  findAll(@Req() req: AuthenticatedRequest, @Query() query: QueryListingsDto) {
    return this.listingsService.findAll(req.user.id, query);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get a single discovered listing by ID',
  })
  @ApiParam({
    name: 'id',
    description: 'UUID of the discovered listing',
    format: 'uuid',
  })
  @ApiResponse({
    status: 200,
    description: 'Discovered listing retrieved successfully.',
  })
  @ApiResponse({
    status: 404,
    description: 'Discovered listing not found.',
  })
  findOne(
    @Req() req: AuthenticatedRequest,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.listingsService.findOne(req.user.id, id);
  }

  @Get(':id/audit')
  @ApiOperation({
    summary:
      'Get combined audit details (shortlist, Lighthouse, and Playwright snapshot) for a listing',
  })
  @ApiParam({
    name: 'id',
    description: 'Discovered listing UUID',
    format: 'uuid',
  })
  @ApiResponse({
    status: 200,
    description: 'Listing audit details retrieved successfully.',
  })
  @ApiResponse({
    status: 404,
    description: 'Discovered listing not found in active organization.',
  })
  getAuditDetails(
    @Req() req: AuthenticatedRequest,
    @Param('id', new ParseUUIDPipe()) id: string,
  ) {
    return this.listingsService.getAuditDetails(req.user.id, id);
  }

  @Patch(':id')
  @ApiOperation({
    summary: 'Update discovered listing details',
  })
  @ApiParam({
    name: 'id',
    description: 'UUID of the discovered listing',
    format: 'uuid',
  })
  @ApiResponse({
    status: 200,
    description: 'Discovered listing updated successfully.',
  })
  @ApiResponse({
    status: 404,
    description: 'Discovered listing not found.',
  })
  update(
    @Req() req: AuthenticatedRequest,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateListingDto,
  ) {
    return this.listingsService.update(req.user.id, id, dto);
  }

  @Post(':id/enrich')
  @ApiOperation({
    summary: 'Enrich a discovered listing from its website',
  })
  @ApiParam({
    name: 'id',
    description: 'UUID of the discovered listing',
    format: 'uuid',
  })
  @ApiResponse({
    status: 201,
    description: 'Listing enriched and updated successfully.',
  })
  @ApiResponse({
    status: 404,
    description: 'Discovered listing not found.',
  })
  enrich(
    @Req() req: AuthenticatedRequest,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.enrichmentService.enrichListing(req.user.id, id);
  }

  @Post(':id/audit')
  @ApiOperation({
    summary: 'Run a Lighthouse audit on a single listing website',
  })
  @ApiParam({
    name: 'id',
    description: 'Discovered listing UUID',
    format: 'uuid',
  })
  @ApiResponse({
    status: 201,
    description: 'Lighthouse audit completed and saved',
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid UUID or listing has no websiteUrl',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - missing or invalid access token',
  })
  @ApiResponse({
    status: 404,
    description: 'Discovered listing not found in active organization',
  })
  auditOne(
    @Req() req: AuthenticatedRequest,
    @Param('id', new ParseUUIDPipe()) id: string,
  ) {
    return this.lighthouseAuditService.auditListing(req.user.id, id);
  }

  @Patch(':id/manual-psi')
  @ApiOperation({
    summary: 'Inject manual PageSpeed Insights / Lighthouse audit results',
  })
  @ApiParam({
    name: 'id',
    description: 'Discovered listing UUID',
    format: 'uuid',
  })
  @ApiBody({ type: ManualPsiAuditDto })
  @ApiResponse({
    status: 200,
    description: 'Manual Lighthouse results saved and shortlist recomputed.',
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid UUID or no Lighthouse category scores provided.',
  })
  @ApiResponse({
    status: 404,
    description: 'Discovered listing not found in active organization.',
  })
  injectManualPsi(
    @Req() req: AuthenticatedRequest,
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() dto: ManualPsiAuditDto,
  ) {
    return this.lighthouseAuditService.injectManualPsiAudit(
      req.user.id,
      id,
      dto,
    );
  }

  @Get(':id/lighthouse')
  @ApiOperation({
    summary: 'Get stored Lighthouse results for a single listing',
  })
  @ApiParam({
    name: 'id',
    description: 'Discovered listing UUID',
    format: 'uuid',
  })
  @ApiResponse({
    status: 200,
    description: 'Listing Lighthouse results retrieved',
  })
  @ApiResponse({
    status: 404,
    description: 'Discovered listing not found in active organization',
  })
  getLighthouse(
    @Req() req: AuthenticatedRequest,
    @Param('id', new ParseUUIDPipe()) id: string,
  ) {
    return this.lighthouseAuditService.getListingLighthouse(req.user.id, id);
  }

  @Post(':id/playwright-audit')
  @ApiOperation({
    summary: 'Run a Playwright snapshot audit on a single listing website',
  })
  @ApiParam({
    name: 'id',
    description: 'Discovered listing UUID',
    format: 'uuid',
  })
  @ApiResponse({
    status: 201,
    description: 'Playwright snapshot audit completed and saved',
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid UUID, missing websiteUrl, or listing not shortlisted',
  })
  @ApiResponse({
    status: 404,
    description: 'Discovered listing not found in active organization',
  })
  runPlaywrightAudit(
    @Req() req: AuthenticatedRequest,
    @Param('id', new ParseUUIDPipe()) id: string,
  ) {
    return this.playwrightAuditService.auditListing(req.user.id, id);
  }

  @Get(':id/playwright-snapshot')
  @ApiOperation({
    summary: 'Get stored Playwright snapshot data for a single listing',
  })
  @ApiParam({
    name: 'id',
    description: 'Discovered listing UUID',
    format: 'uuid',
  })
  @ApiResponse({
    status: 200,
    description: 'Listing Playwright snapshot retrieved',
  })
  @ApiResponse({
    status: 404,
    description: 'Discovered listing not found in active organization',
  })
  getPlaywrightSnapshot(
    @Req() req: AuthenticatedRequest,
    @Param('id', new ParseUUIDPipe()) id: string,
  ) {
    return this.playwrightAuditService.getListingSnapshot(req.user.id, id);
  }

  @Get(':id/playwright-snapshot/screenshot/:viewport')
  @ApiOperation({
    summary: 'Stream a stored desktop or mobile Playwright screenshot PNG',
  })
  @ApiParam({
    name: 'id',
    description: 'Discovered listing UUID',
    format: 'uuid',
  })
  @ApiParam({
    name: 'viewport',
    description: 'Screenshot viewport',
    enum: ['desktop', 'mobile'],
  })
  @ApiResponse({
    status: 200,
    description: 'PNG screenshot streamed successfully',
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid UUID or invalid viewport',
  })
  @ApiResponse({
    status: 404,
    description: 'Listing or screenshot not found in active organization',
  })
  async getPlaywrightScreenshot(
    @Req() req: AuthenticatedRequest,
    @Param('id', ParseUUIDPipe) id: string,
    @Param('viewport') viewport: string,
    @Res() res: Response,
  ) {
    const { buffer, contentType } =
      await this.listingsService.getPlaywrightScreenshot(
        req.user.id,
        id,
        viewport,
      );

    res.setHeader('Content-Type', contentType);
    res.setHeader('Cache-Control', 'private, max-age=300');
    res.send(buffer);
  }

  @Post('batch/lighthouse')
  @ApiOperation({
    summary: 'Run Lighthouse audits in batch for listings on the current page',
  })
  @ApiBody({
    schema: {
      type: 'object',
      required: ['listingIds'],
      properties: {
        listingIds: {
          type: 'array',
          items: { type: 'string', format: 'uuid' },
          maxItems: 15,
        },
      },
    },
  })
  @ApiResponse({
    status: 201,
    description: 'Batch Lighthouse audit completed.',
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid request body or listing IDs',
  })
  @ApiResponse({
    status: 403,
    description: 'User does not belong to an active organization.',
  })
  runBatchLighthouse(
    @Req() req: AuthenticatedRequest,
    @Body() dto: BatchAuditListingsDto,
  ) {
    return this.lighthouseAuditService.runBatchAudits(
      req.user.id,
      dto.listingIds,
    );
  }

  @Post('batch/playwright')
  @ApiOperation({
    summary:
      'Run Playwright snapshots in batch for shortlisted listings on the current page',
  })
  @ApiBody({
    schema: {
      type: 'object',
      required: ['listingIds'],
      properties: {
        listingIds: {
          type: 'array',
          items: { type: 'string', format: 'uuid' },
          maxItems: 15,
        },
      },
    },
  })
  @ApiResponse({
    status: 201,
    description: 'Batch Playwright snapshot audit completed.',
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid request body or listing IDs',
  })
  @ApiResponse({
    status: 403,
    description: 'User does not belong to an active organization.',
  })
  runBatchPlaywright(
    @Req() req: AuthenticatedRequest,
    @Body() dto: BatchAuditListingsDto,
  ) {
    return this.playwrightAuditService.runBatchSnapshots(
      req.user.id,
      dto.listingIds,
    );
  }
}
