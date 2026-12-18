import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  IsUrl,
} from 'class-validator';

export class CreateListingDto {
  @ApiProperty({
    description: 'Campaign UUID this listing belongs to',
    format: 'uuid',
  })
  @IsUUID()
  campaignId: string;

  @ApiProperty({ example: 'Lahore Dental Care' })
  @IsString()
  @IsNotEmpty()
  businessName: string;

  @ApiPropertyOptional({ example: 'https://lahoredentalcare.com' })
  @IsOptional()
  @IsUrl({ require_protocol: false })
  websiteUrl?: string;

  @ApiPropertyOptional({ example: 'info@lahoredentalcare.com' })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiPropertyOptional({ example: '+92 300 1234567' })
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiPropertyOptional({ example: 'Gulberg III, Lahore' })
  @IsOptional()
  @IsString()
  address?: string;
}
