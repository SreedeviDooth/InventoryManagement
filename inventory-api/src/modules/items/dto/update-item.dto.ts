import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, IsNumber, IsBoolean, IsUUID, Min, Max, Length, Matches } from 'class-validator';

export class UpdateItemDto {
  @ApiPropertyOptional({ example: 'LAPTOP001', description: 'Stock Keeping Unit' })
  @IsOptional()
  @IsString()
  @Length(1, 100)
  @Matches(/^[A-Za-z0-9\-_]+$/, { message: 'SKU must contain only letters, numbers, hyphens, and underscores' })
  sku?: string;

  @ApiPropertyOptional({ example: 'Dell Laptop', description: 'Item name' })
  @IsOptional()
  @IsString()
  @Length(1, 255)
  name?: string;

  @ApiPropertyOptional({ example: 'Dell Inspiron 15-inch laptop', description: 'Item description' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ description: 'Category ID' })
  @IsOptional()
  @IsUUID()
  category_id?: string;

  @ApiPropertyOptional({ example: 'EA', description: 'Unit of measure' })
  @IsOptional()
  @IsString()
  @Length(1, 50)
  unit_of_measure?: string;

  @ApiPropertyOptional({ example: 599.99, description: 'Item cost' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(999999999.99)
  cost?: number;

  @ApiPropertyOptional({ example: 799.99, description: 'Selling price' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(999999999.99)
  selling_price?: number;

  @ApiPropertyOptional({ example: 5, description: 'Reorder point' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(999999999.999)
  reorder_point?: number;

  @ApiPropertyOptional({ example: 2, description: 'Safety stock level' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(999999999.999)
  safety_stock?: number;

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
