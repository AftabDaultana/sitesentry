import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsUUID, ArrayMaxSize, ArrayNotEmpty } from 'class-validator';

export class BatchAuditListingsDto {
  @ApiProperty({
    example: 'bf4a577a-6deb-45bf-a396-7b40dc1bdd02',
  })
  @IsArray()
  @ArrayNotEmpty()
  @ArrayMaxSize(15)
  @IsUUID(4, { each: true })
  listingIds!: string[];
}
