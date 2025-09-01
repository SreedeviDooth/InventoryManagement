import { Entity, Column, ManyToMany, OneToMany, Index } from 'typeorm';
import { CompanyEntity } from '@/shared/entities/base.entity';
import { User } from '@/modules/users/entities/user.entity';
import { Permission } from './permission.entity';

@Entity('roles')
@Index(['company_id', 'name'], { unique: true })
export class Role extends CompanyEntity {
  @Column({ type: 'varchar', length: 100, nullable: false })
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'boolean', default: false })
  is_system_role: boolean;

  @Column({ type: 'boolean', default: true })
  is_active: boolean;

  // Relationships
  @ManyToMany(() => User, user => user.roles)
  users: User[];

  @OneToMany(() => Permission, permission => permission.role)
  permissions: Permission[];
}




