import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateListingDto {
  @ApiPropertyOptional({
    example: 'Adelaide Roof Restorations Pty Ltd',
  })
  @IsOptional()
  @IsString()
  @MaxLength(200)
  businessName?: string;

  @ApiPropertyOptional({
    example: 'quotes@adelaideroofing.com.au',
  })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiPropertyOptional({
    example: '+61 8 8123 4567',
  })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  phone?: string;
}
