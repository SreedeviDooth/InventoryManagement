import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AppModule } from '../src/app.module';
import { User } from '../src/modules/users/entities/user.entity';
import { Company } from '../src/modules/companies/entities/company.entity';
import { Role } from '../src/modules/roles/entities/role.entity';

export let app: INestApplication;
export let userRepository: Repository<User>;
export let companyRepository: Repository<Company>;
export let roleRepository: Repository<Role>;

beforeAll(async () => {
  const moduleFixture: TestingModule = await Test.createTestingModule({
    imports: [
      ConfigModule.forRoot({
        isGlobal: true,
        envFilePath: '.env.test',
      }),
      TypeOrmModule.forRoot({
        type: 'postgres',
        host: process.env.DB_HOST || 'localhost',
        port: parseInt(process.env.DB_PORT) || 5432,
        username: process.env.DB_USER || 'postgres',
        password: process.env.DB_PASS || 'postgres',
        database: process.env.DB_NAME || 'inventory_test',
        entities: [__dirname + '/../src/**/*.entity{.ts,.js}'],
        synchronize: true,
        logging: false,
      }),
      AppModule,
    ],
  }).compile();

  app = moduleFixture.createNestApplication();
  await app.init();

  userRepository = moduleFixture.get<Repository<User>>(getRepositoryToken(User));
  companyRepository = moduleFixture.get<Repository<Company>>(getRepositoryToken(Company));
  roleRepository = moduleFixture.get<Repository<Role>>(getRepositoryToken(Role));
});

afterAll(async () => {
  await app.close();
});

beforeEach(async () => {
  // Clear all data before each test
  await userRepository.clear();
  await companyRepository.clear();
  await roleRepository.clear();
});



