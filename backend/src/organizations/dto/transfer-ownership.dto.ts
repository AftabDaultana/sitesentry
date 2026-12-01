import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class TransferOwnershipDto {
  @ApiProperty({ example: 'member-uuid-here' })
  @IsString()
  @IsNotEmpty()
  targetMemberId: string;
}
