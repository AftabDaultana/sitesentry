import { IsIn } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ReviewJoinRequestDto {
  @ApiProperty({
    enum: ['ACCEPTED', 'REJECTED'],
    example: 'ACCEPTED',
  })
  @IsIn(['ACCEPTED', 'REJECTED'], {
    message: 'Status must be either ACCEPTED or REJECTED',
  })
  status: 'ACCEPTED' | 'REJECTED';
}
