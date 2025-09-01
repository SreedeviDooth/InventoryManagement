import { ApiProperty } from '@nestjs/swagger';

export class ErrorDetailDto {
  @ApiProperty()
  field: string;

  @ApiProperty()
  message: string;
}

export class ErrorResponseDto {
  @ApiProperty()
  success: false;

  @ApiProperty()
  error: {
    code: string;
    message: string;
    details?: ErrorDetailDto[];
  };

  @ApiProperty()
  timestamp: string;
}



