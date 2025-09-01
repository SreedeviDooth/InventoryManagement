import { ApiProperty } from '@nestjs/swagger';

export class SuccessResponseDto<T> {
  @ApiProperty()
  success: true;

  @ApiProperty()
  data: T;

  @ApiProperty()
  message?: string;

  @ApiProperty()
  timestamp: string;
}



