import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  IsBoolean,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  IsUUID,
  Max,
  Min,
} from 'class-validator';
import { DiscoverySourceType } from '../../generated/prisma/index.js';

export class QueryListingsDto {
  @ApiPropertyOptional({
    example: 'bf4a577a-6deb-45bf-a396-7b40dc1bdd02',
  })
  @IsOptional()
  @IsUUID()
  campaignId?: string;

  @ApiPropertyOptional({
    example: DiscoverySourceType.SEARCH_ENGINE,
  })
  @IsOptional()
  @IsEnum(DiscoverySourceType)
  sourceType?: DiscoverySourceType;

  @ApiPropertyOptional({
    example: true,
  })
  @IsOptional()
  @Transform(({ value }) => value === 'true' || value === true)
  @IsBoolean()
  shortlistedOnly?: boolean;

  @ApiPropertyOptional({
    example: 'adelaide roofing',
  })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({
    example: 1,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page: number = 1;

  @ApiPropertyOptional({
    example: 20,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit: number = 20;
}
