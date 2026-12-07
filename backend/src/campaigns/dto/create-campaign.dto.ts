import { ApiProperty } from '@nestjs/swagger';
import {
  IsInt,
  IsString,
  IsNotEmpty,
  IsOptional,
  Max,
  Min,
  MaxLength,
} from 'class-validator';

export class CreateCampaignDto {
  @ApiProperty({ example: 'London Dental Clinics' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  name: string;

  @ApiProperty({ example: 'Dental Clinics' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  query: string;

  @ApiProperty({ example: 'London, UK' })
  @IsString()
  @MaxLength(120)
  location?: string;

  @ApiProperty({ example: 'Healthcare & Dental' })
  @IsString()
  @MaxLength(120)
  niche?: string;

  @ApiProperty({ example: 20 })
  @IsInt()
  @IsOptional()
  @Min(1)
  @Max(100)
  maxResults?: number;
}
