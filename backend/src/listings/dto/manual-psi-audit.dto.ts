import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsNumber, IsOptional, IsString, Max, Min } from 'class-validator';

export class ManualPsiAuditDto {
  @ApiPropertyOptional({
    example: 'https://example.com/',
    description: 'Final audited URL (defaults to listing websiteUrl)',
  })
  @IsOptional()
  @IsString()
  finalUrl?: string | null;

  @ApiPropertyOptional({ example: 62, minimum: 0, maximum: 100 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  @Max(100)
  performanceScore?: number | null;

  @ApiPropertyOptional({ example: 84, minimum: 0, maximum: 100 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  @Max(100)
  accessibilityScore?: number | null;

  @ApiPropertyOptional({ example: 92, minimum: 0, maximum: 100 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  @Max(100)
  bestPracticesScore?: number | null;

  @ApiPropertyOptional({ example: 78, minimum: 0, maximum: 100 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  @Max(100)
  seoScore?: number | null;

  @ApiPropertyOptional({ example: 2400, minimum: 0 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  firstContentfulPaintMs?: number | null;

  @ApiPropertyOptional({ example: 4100, minimum: 0 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  largestContentfulPaintMs?: number | null;

  @ApiPropertyOptional({ example: 0.14, minimum: 0 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  cumulativeLayoutShift?: number | null;

  @ApiPropertyOptional({ example: 380, minimum: 0 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  totalBlockingTimeMs?: number | null;
}
