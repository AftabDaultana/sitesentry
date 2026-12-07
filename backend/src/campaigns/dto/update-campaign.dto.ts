import {
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { CampaignStatus } from '../../generated/prisma/client.d.js';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateCampaignDto {
  @ApiProperty({ example: 'London Dental Clinics' })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  name?: string;

  @ApiProperty({ example: 'Dental Clinics' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  query?: string;

  @ApiProperty({ example: 'London, UK' })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  location?: string;

  @ApiProperty({ example: 'Healthcare & Dental' })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  niche?: string;

  @ApiProperty({ example: 20 })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(100)
  maxResults?: number;
}
