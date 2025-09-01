import { Entity, Column, ManyToOne, OneToMany, Index } from 'typeorm';
import { CompanyEntity } from '@/shared/entities/base.entity';
import { Company } from '@/modules/companies/entities/company.entity';
import { User } from '@/modules/users/entities/user.entity';
import { Item } from '@/modules/items/entities/item.entity';
import { StockMovement } from '@/modules/stock-movements/entities/stock-movement.entity';

@Entity('warehouses')
@Index(['company_id', 'code'], { unique: true })
@Index(['company_id', 'name'], { unique: true })
@Index(['manager_id'])
@Index(['is_active'])
export class Warehouse extends CompanyEntity {
  @Column({ type: 'varchar', length: 255, nullable: false })
  name: string;

  @Column({ type: 'varchar', length: 50, nullable: false })
  code: string;

  @Column({ type: 'text', nullable: true })
  address: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  city: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  state: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  country: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  postal_code: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  phone: string;

  @Column({ type: 'uuid', nullable: true })
  manager_id: string;

  @Column({ type: 'boolean', default: true })
  is_active: boolean;

  // Relationships
  @ManyToOne(() => Company, company => company.warehouses)
  company: Company;

  @ManyToOne(() => User, user => user.id)
  manager: User;

  @OneToMany(() => Item, item => item.company)
  items: Item[];

  @OneToMany(() => StockMovement, movement => movement.warehouse)
  stock_movements: StockMovement[];

  @OneToMany(() => StockMovement, movement => movement.source_warehouse)
  source_transfers: StockMovement[];

  @OneToMany(() => StockMovement, movement => movement.destination_warehouse)
  destination_transfers: StockMovement[];
}




