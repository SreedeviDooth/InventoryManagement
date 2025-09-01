import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async create(createUserDto: CreateUserDto, companyId: string): Promise<User> {
    const existingUser = await this.findByEmail(createUserDto.email);
    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);
    
    const user = this.usersRepository.create({
      ...createUserDto,
      password_hash: hashedPassword,
      company_id: companyId,
    });

    return this.usersRepository.save(user);
  }

  async findAll(companyId: string): Promise<User[]> {
    return this.usersRepository.find({
      where: { company_id: companyId, deleted_at: null },
      relations: ['roles'],
    });
  }

  async findById(id: string): Promise<User> {
    const user = await this.usersRepository.findOne({
      where: { id, deleted_at: null },
      relations: ['roles', 'company'],
    });

    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.usersRepository.findOne({
      where: { email, deleted_at: null },
      relations: ['roles'],
    });
  }

  async update(id: string, updateUserDto: UpdateUserDto, companyId: string): Promise<User> {
    const user = await this.findById(id);
    
    if (user.company_id !== companyId) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    if (updateUserDto.password) {
      const password_hash = await bcrypt.hash(updateUserDto.password, 10);
      delete updateUserDto.password;
      Object.assign(user, { password_hash });
    }

    Object.assign(user, updateUserDto);
    return this.usersRepository.save(user);
  }

  async remove(id: string, companyId: string): Promise<void> {
    const user = await this.findById(id);
    
    if (user.company_id !== companyId) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    user.deleted_at = new Date();
    await this.usersRepository.save(user);
  }

  async updateLastLogin(id: string): Promise<void> {
    await this.usersRepository.update(id, {
      last_login_at: new Date(),
      failed_login_attempts: 0,
      locked_until: null,
    });
  }

  async incrementFailedLoginAttempts(id: string): Promise<void> {
    const user = await this.findById(id);
    user.failed_login_attempts += 1;
    
    if (user.failed_login_attempts >= 5) {
      user.locked_until = new Date(Date.now() + 30 * 60 * 1000); // Lock for 30 minutes
    }
    
    await this.usersRepository.save(user);
  }
}
