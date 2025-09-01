import { Entity, Column, ManyToOne, OneToMany, Index } from 'typeorm';
import { CompanyEntity } from '@/shared/entities/base.entity';
import { Company } from '@/modules/companies/entities/company.entity';
import { Item } from '@/modules/items/entities/item.entity';

@Entity('categories')
@Index(['company_id', 'name'], { unique: true })
@Index(['parent_id'])
@Index(['is_active'])
export class Category extends CompanyEntity {
  @Column({ type: 'varchar', length: 255, nullable: false })
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'uuid', nullable: true })
  parent_id: string;

  @Column({ type: 'boolean', default: true })
  is_active: boolean;

  @Column({ type: 'integer', default: 0 })
  sort_order: number;

  // Relationships
  @ManyToOne(() => Company, company => company.categories)
  company: Company;

  @ManyToOne(() => Category, category => category.children)
  parent: Category;

  @OneToMany(() => Category, category => category.parent)
  children: Category[];

  @OneToMany(() => Item, item => item.category)
  items: Item[];
}




