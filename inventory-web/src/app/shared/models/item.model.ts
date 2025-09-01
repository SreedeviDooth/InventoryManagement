import { CompanyEntity } from './base.model';

export interface Category {
  id: string;
  name: string;
  description?: string;
  parent_id?: string;
  is_active: boolean;
  sort_order: number;
}

export interface Item extends CompanyEntity {
  sku: string;
  name: string;
  description?: string;
  category_id?: string;
  category?: Category;
  unit_of_measure: string;
  cost: number;
  selling_price: number;
  reorder_point: number;
  safety_stock: number;
  max_stock?: number;
  weight?: number;
  dimensions?: string;
  barcode?: string;
  is_active: boolean;
  is_tracked: boolean;
  currentStock?: number;
}

export interface CreateItemRequest {
  sku: string;
  name: string;
  description?: string;
  category_id?: string;
  unit_of_measure: string;
  cost: number;
  selling_price: number;
  reorder_point: number;
  safety_stock: number;
  max_stock?: number;
  weight?: number;
  dimensions?: string;
  barcode?: string;
  is_active?: boolean;
  is_tracked?: boolean;
}

export interface UpdateItemRequest extends Partial<CreateItemRequest> {}








