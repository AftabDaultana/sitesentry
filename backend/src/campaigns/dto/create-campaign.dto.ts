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
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  name: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  query: string;

  @IsString()
  @MaxLength(120)
  location?: string;

  @IsString()
  @MaxLength(120)
  niche?: string;

  @IsInt()
  @IsOptional()
  @Min(1)
  @Max(100)
  maxResults?: number;

  @IsString()
  @IsOptional()
  organizationId: string;
}
