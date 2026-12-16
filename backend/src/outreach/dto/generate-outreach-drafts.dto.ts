import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  ArrayMaxSize,
  ArrayMinSize,
  ArrayUnique,
  IsArray,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
} from 'class-validator';

export class GenerateOutreachDraftsDto {
  @ApiProperty({
    example: ['550e8400-e29b-41d4-a716-446655440000'],
  })
  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(15)
  @ArrayUnique()
  @IsUUID('4', { each: true })
  listingIds!: string[];

  @ApiPropertyOptional({
    example: 'concise, consultative, and focused on mobile speed',
  })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  tone?: string;

  @ApiPropertyOptional({
    example: 'Offer a free 5-minute Loom walkthrough of their Core Web Vitals.',
  })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  customNote?: string;
}
