import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, IsNumber, IsBoolean, IsUUID, Min, Max, Length, Matches } from 'class-validator';

export class CreateItemDto {
  @ApiProperty({ example: 'LAPTOP001', description: 'Stock Keeping Unit' })
  @IsString()
  @Length(1, 100)
  @Matches(/^[A-Za-z0-9\-_]+$/, { message: 'SKU must contain only letters, numbers, hyphens, and underscores' })
  sku: string;

  @ApiProperty({ example: 'Dell Laptop', description: 'Item name' })
  @IsString()
  @Length(1, 255)
  name: string;

  @ApiPropertyOptional({ example: 'Dell Inspiron 15-inch laptop', description: 'Item description' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ description: 'Category ID' })
  @IsOptional()
  @IsUUID()
  category_id?: string;

  @ApiProperty({ example: 'EA', description: 'Unit of measure' })
  @IsString()
  @Length(1, 50)
  unit_of_measure: string;

  @ApiProperty({ example: 599.99, description: 'Item cost' })
  @IsNumber()
  @Min(0)
  @Max(999999999.99)
  cost: number;

  @ApiProperty({ example: 799.99, description: 'Selling price' })
  @IsNumber()
  @Min(0)
  @Max(999999999.99)
  selling_price: number;

  @ApiProperty({ example: 5, description: 'Reorder point' })
  @IsNumber()
  @Min(0)
  @Max(999999999.999)
  reorder_point: number;

  @ApiProperty({ example: 2, description: 'Safety stock level' })
  @IsNumber()
  @Min(0)
  @Max(999999999.999)
  safety_stock: number;

  @ApiPropertyOptional({ example: 100, description: 'Maximum stock level' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(999999999.999)
  max_stock?: number;

  @ApiPropertyOptional({ example: 2.5, description: 'Item weight in kg' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(999999.999)
  weight?: number;

  @ApiPropertyOptional({ example: '15x10x2 inches', description: 'Item dimensions' })
  @IsOptional()
  @IsString()
  @Length(1, 100)
  dimensions?: string;

  @ApiPropertyOptional({ example: '1234567890123', description: 'Barcode' })
  @IsOptional()
  @IsString()
  @Length(1, 100)
  barcode?: string;

  @ApiPropertyOptional({ default: true, description: 'Whether item is active' })
  @IsOptional()
  @IsBoolean()
  is_active?: boolean;

  @ApiPropertyOptional({ default: true, description: 'Whether item is tracked in inventory' })
  @IsOptional()
  @IsBoolean()
  is_tracked?: boolean;
}




