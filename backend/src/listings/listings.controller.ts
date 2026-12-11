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
  UseGuards,
} from '@nestjs/common';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { QueryListingsDto } from './dto/query-listings.dto.js';
import { UpdateListingDto } from './dto/update-listing.dto.js';
import { ListingsService } from './listings.service.js';
import { EnrichmentService } from './enrichment.service.js';
import { LighthouseAuditService } from './lighthouse-audit.service.js';
import { PlaywrightAuditService } from './playwright-audit.service.js';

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
    summary: 'Run a Playwright snapshot audit on a shortlisted listing website',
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
}
