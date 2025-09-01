import { Entity, Column, OneToMany, Index } from 'typeorm';
import { BaseEntity } from '@/shared/entities/base.entity';
import { User } from '@/modules/users/entities/user.entity';
import { Warehouse } from '@/modules/warehouses/entities/warehouse.entity';
import { Item } from '@/modules/items/entities/item.entity';
import { Category } from '@/modules/categories/entities/category.entity';

@Entity('companies')
@Index(['name'], { unique: true })
@Index(['tax_id'], { unique: true, where: '"tax_id" IS NOT NULL' })
export class Company extends BaseEntity {
  @Column({ type: 'varchar', length: 255, nullable: false })
  name: string;

  @Column({ type: 'varchar', length: 500, nullable: true })
  legal_name: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  tax_id: string;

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

  @Column({ type: 'varchar', length: 255, nullable: true })
  email: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  website: string;

  @Column({ type: 'varchar', length: 3, default: 'USD' })
  currency_code: string;

  @Column({ type: 'varchar', length: 50, default: 'UTC' })
  timezone: string;

  @Column({ type: 'date', default: '2000-01-01' })
  fiscal_year_start: string;

  @Column({ type: 'varchar', length: 500, nullable: true })
  logo_url: string;

  @Column({ type: 'boolean', default: true })
  is_active: boolean;

  // Relationships
  @OneToMany(() => User, user => user.company)
  users: User[];

  @OneToMany(() => Warehouse, warehouse => warehouse.company)
  warehouses: Warehouse[];

  @OneToMany(() => Item, item => item.company)
  items: Item[];

  @OneToMany(() => Category, category => category.company)
  categories: Category[];


}
