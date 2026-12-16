import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail,
  IsIn,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class UpdateOutreachDraftDto {
  @ApiPropertyOptional({
    example: 'owner@acmeplumbing.com',
  })
  @IsOptional()
  @IsEmail()
  recipientEmail?: string;

  @ApiPropertyOptional({
    example: 'Jordan Taylor',
  })
  @IsOptional()
  @IsString()
  @MaxLength(160)
  recipientName?: string;

  @ApiPropertyOptional({
    example: 'Quick mobile speed & SEO notes for Acme Plumbing',
  })
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(200)
  subject?: string;

  @ApiPropertyOptional({
    example:
      'Hi Jordan,\n\nI reviewed your website and noticed a few mobile performance bottlenecks...',
  })
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(8000)
  body?: string;

  @ApiPropertyOptional({
    example: 'READY',
  })
  @IsOptional()
  @IsIn(['DRAFT', 'READY'])
  status?: 'DRAFT' | 'READY';
}
