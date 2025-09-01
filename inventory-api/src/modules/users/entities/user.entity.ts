import { Entity, Column, ManyToOne, ManyToMany, JoinTable, Index } from 'typeorm';
import { CompanyEntity } from '@/shared/entities/base.entity';
import { Company } from '@/modules/companies/entities/company.entity';
import { Role } from '@/modules/roles/entities/role.entity';

@Entity('users')
@Index(['email'], { unique: true })
@Index(['company_id'])
@Index(['is_active'])
export class User extends CompanyEntity {
  @Column({ type: 'varchar', length: 255, nullable: false })
  email: string;

  @Column({ type: 'varchar', length: 255, nullable: false })
  password_hash: string;

  @Column({ type: 'varchar', length: 100, nullable: false })
  first_name: string;

  @Column({ type: 'varchar', length: 100, nullable: false })
  last_name: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  phone: string;

  @Column({ type: 'boolean', default: true })
  is_active: boolean;

  @Column({ type: 'boolean', default: false })
  is_verified: boolean;

  @Column({ type: 'timestamp with time zone', nullable: true })
  last_login_at: Date;

  @Column({ type: 'timestamp with time zone', default: () => 'CURRENT_TIMESTAMP' })
  password_changed_at: Date;

  @Column({ type: 'timestamp with time zone', nullable: true })
  account_expires_at: Date;

  @Column({ type: 'integer', default: 0 })
  failed_login_attempts: number;

  @Column({ type: 'timestamp with time zone', nullable: true })
  locked_until: Date;

  // Relationships
  @ManyToOne(() => Company, company => company.users)
  @JoinTable({ name: 'company_id' })
  company: Company;

  @ManyToMany(() => Role, role => role.users)
  @JoinTable({
    name: 'user_roles',
    joinColumn: { name: 'user_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'role_id', referencedColumnName: 'id' },
  })
  roles: Role[];

  // Virtual properties
  get fullName(): string {
    return `${this.first_name} ${this.last_name}`;
  }
}




