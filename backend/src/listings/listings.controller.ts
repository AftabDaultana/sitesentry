import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { QueryListingsDto } from './dto/query-listings.dto.js';
import { UpdateListingDto } from './dto/update-listing.dto.js';
import { ListingsService } from './listings.service.js';

interface AuthenticatedRequest {
  user: {
    id: string;
  };
}

@ApiTags('Listings')
@Controller('listings')
@UseGuards(AuthGuard('jwt'))
export class ListingsController {
  constructor(private readonly listingsService: ListingsService) {}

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
}
