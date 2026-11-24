import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, MaxLength, MinLength } from 'class-validator';

export class UpdateProfileDto {
  @ApiProperty({ example: 'John Doe' })
  @IsString()
  @IsOptional()
  @MinLength(1, { message: 'Name cannot be empty' })
  @MaxLength(100, { message: 'Name must be 100 characters or fewer' })
  name?: string;
}
