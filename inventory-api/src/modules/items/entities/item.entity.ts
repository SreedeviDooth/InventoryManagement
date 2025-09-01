import { Entity, Column, ManyToOne, OneToMany, Index } from 'typeorm';
import { CompanyEntity } from '@/shared/entities/base.entity';
import { Company } from '@/modules/companies/entities/company.entity';
import { Category } from '@/modules/categories/entities/category.entity';
import { StockMovement } from '@/modules/stock-movements/entities/stock-movement.entity';

@Entity('items')
@Index(['company_id', 'sku'], { unique: true })
@Index(['company_id', 'barcode'], { unique: true, where: '"barcode" IS NOT NULL' })
@Index(['category_id'])
@Index(['is_active'])
@Index(['is_tracked'])
export class Item extends CompanyEntity {
  @Column({ type: 'varchar', length: 100, nullable: false })
  sku: string;

  @Column({ type: 'varchar', length: 255, nullable: false })
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'uuid', nullable: true })
  category_id: string;

  @Column({ type: 'varchar', length: 50, nullable: false })
  unit_of_measure: string;

  @Column({ type: 'numeric', precision: 12, scale: 2, nullable: false, default: 0 })
  cost: number;

  @Column({ type: 'numeric', precision: 12, scale: 2, nullable: false, default: 0 })
  selling_price: number;

  @Column({ type: 'numeric', precision: 14, scale: 3, nullable: false, default: 0 })
  reorder_point: number;

  @Column({ type: 'numeric', precision: 14, scale: 3, nullable: false, default: 0 })
  safety_stock: number;

  @Column({ type: 'numeric', precision: 14, scale: 3, nullable: true })
  max_stock: number;

  @Column({ type: 'numeric', precision: 8, scale: 3, nullable: true })
  weight: number;

  @Column({ type: 'varchar', length: 100, nullable: true })
  dimensions: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  barcode: string;

  @Column({ type: 'boolean', default: true })
  is_active: boolean;

  @Column({ type: 'boolean', default: true })
  is_tracked: boolean;

  // Relationships
  @ManyToOne(() => Company, company => company.items)
  company: Company;

  @ManyToOne(() => Category, category => category.items)
  category: Category;

  @OneToMany(() => StockMovement, movement => movement.item)
  stock_movements: StockMovement[];



  // Virtual properties for current stock calculation
  get currentStock(): number {
    if (!this.stock_movements) return 0;
    
    return this.stock_movements.reduce((total, movement) => {
      switch (movement.movement_type) {
        case 'IN':
        case 'ADJUST':
          return total + Number(movement.quantity);
        case 'OUT':
          return total - Number(movement.quantity);
        case 'TRANSFER':
          // For transfers, we need to check if it's incoming or outgoing
          // This is a simplified calculation
          return total;
        default:
          return total;
      }
    }, 0);
  }
}
