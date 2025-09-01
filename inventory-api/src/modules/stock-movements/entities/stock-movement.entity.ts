import { Entity, Column, ManyToOne, Index } from 'typeorm';
import { CompanyEntity } from '@/shared/entities/base.entity';
import { Company } from '@/modules/companies/entities/company.entity';
import { Item } from '@/modules/items/entities/item.entity';
import { Warehouse } from '@/modules/warehouses/entities/warehouse.entity';
import { User } from '@/modules/users/entities/user.entity';

export enum MovementType {
  IN = 'IN',
  OUT = 'OUT',
  ADJUST = 'ADJUST',
  TRANSFER = 'TRANSFER',
}

export enum ReferenceType {
  PURCHASE_ORDER = 'PURCHASE_ORDER',
  SALES_ORDER = 'SALES_ORDER',
  RETURN = 'RETURN',
  ADJUSTMENT = 'ADJUSTMENT',
  TRANSFER = 'TRANSFER',
}

@Entity('stock_movements')
@Index(['company_id'])
@Index(['movement_type'])
@Index(['item_id'])
@Index(['warehouse_id'])
@Index(['reference_type', 'reference_id'])
@Index(['created_at'])
export class StockMovement extends CompanyEntity {
  @Column({
    type: 'enum',
    enum: MovementType,
    nullable: false,
  })
  movement_type: MovementType;

  @Column({ type: 'uuid', nullable: false })
  item_id: string;

  @Column({ type: 'uuid', nullable: false })
  warehouse_id: string;

  @Column({ type: 'uuid', nullable: true })
  source_warehouse_id: string;

  @Column({ type: 'uuid', nullable: true })
  destination_warehouse_id: string;

  @Column({ type: 'numeric', precision: 14, scale: 3, nullable: false })
  quantity: number;

  @Column({ type: 'numeric', precision: 12, scale: 2, nullable: false })
  unit_cost: number;

  @Column({ type: 'numeric', precision: 12, scale: 2, nullable: false })
  total_cost: number;

  @Column({
    type: 'enum',
    enum: ReferenceType,
    nullable: true,
  })
  reference_type: ReferenceType;

  @Column({ type: 'uuid', nullable: true })
  reference_id: string;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @Column({ type: 'uuid', nullable: false })
  created_by: string;

  // Relationships
  @ManyToOne(() => Company, company => company.items)
  company: Company;

  @ManyToOne(() => Item, item => item.stock_movements)
  item: Item;

  @ManyToOne(() => Warehouse, warehouse => warehouse.stock_movements)
  warehouse: Warehouse;

  @ManyToOne(() => Warehouse, warehouse => warehouse.source_transfers)
  source_warehouse: Warehouse;

  @ManyToOne(() => Warehouse, warehouse => warehouse.destination_transfers)
  destination_warehouse: Warehouse;

  @ManyToOne(() => User, user => user.id)
  creator: User;
}




