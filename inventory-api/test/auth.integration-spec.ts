import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { app, userRepository, companyRepository, roleRepository } from './jest-integration.setup';
import { User } from '../src/modules/users/entities/user.entity';
import { Company } from '../src/modules/companies/entities/company.entity';
import { Role } from '../src/modules/roles/entities/role.entity';
import * as bcrypt from 'bcrypt';

describe('Auth Integration Tests (e2e)', () => {
  let testCompany: Company;
  let testRole: Role;
  let testUser: User;

  beforeEach(async () => {
    // Create test company
    testCompany = companyRepository.create({
      name: 'Test Company',
      legal_name: 'Test Company LLC',
      tax_id: 'TEST123',
      address: '123 Test St',
      city: 'Test City',
      state: 'TS',
      country: 'US',
      postal_code: '12345',
      phone: '123-456-7890',
      email: 'test@company.com',
      website: 'https://testcompany.com',
      currency_code: 'USD',
      timezone: 'UTC',
      fiscal_year_start: '2000-01-01',
      is_active: true,
    });
    await companyRepository.save(testCompany);

    // Create test role
    testRole = roleRepository.create({
      name: 'ADMIN',
      description: 'Administrator role',
      is_system_role: true,
      is_active: true,
      company_id: testCompany.id,
    });
    await roleRepository.save(testRole);

    // Create test user
    const hashedPassword = await bcrypt.hash('TestPassword123!', 10);
    testUser = userRepository.create({
      email: 'test@example.com',
      password_hash: hashedPassword,
      first_name: 'Test',
      last_name: 'User',
      phone: '123-456-7890',
      is_active: true,
      is_verified: true,
      company_id: testCompany.id,
      roles: [testRole],
    });
    await userRepository.save(testUser);
  });

  describe('/api/auth/login (POST)', () => {
    it('should login with valid credentials', () => {
      return request(app.getHttpServer())
        .post('/api/auth/login')
        .send({
          email: 'test@example.com',
          password: 'TestPassword123!',
        })
        .expect(200)
        .expect((res) => {
          expect(res.body.success).toBe(true);
          expect(res.body.data.access_token).toBeDefined();
          expect(res.body.data.refresh_token).toBeDefined();
          expect(res.body.data.user.email).toBe('test@example.com');
        });
    });

    it('should fail with invalid credentials', () => {
      return request(app.getHttpServer())
        .post('/api/auth/login')
        .send({
          email: 'test@example.com',
          password: 'wrongpassword',
        })
        .expect(401)
        .expect((res) => {
          expect(res.body.success).toBe(false);
          expect(res.body.error.message).toContain('Invalid credentials');
        });
    });

    it('should fail with non-existent user', () => {
      return request(app.getHttpServer())
        .post('/api/auth/login')
        .send({
          email: 'nonexistent@example.com',
          password: 'TestPassword123!',
        })
        .expect(401)
        .expect((res) => {
          expect(res.body.success).toBe(false);
        });
    });
  });

  describe('/api/auth/refresh (POST)', () => {
    it('should refresh token with valid refresh token', async () => {
      // First login to get tokens
      const loginResponse = await request(app.getHttpServer())
        .post('/api/auth/login')
        .send({
          email: 'test@example.com',
          password: 'TestPassword123!',
        });

      const refreshToken = loginResponse.body.data.refresh_token;

      // Then refresh
      return request(app.getHttpServer())
        .post('/api/auth/refresh')
        .send({
          refresh_token: refreshToken,
        })
        .expect(200)
        .expect((res) => {
          expect(res.body.success).toBe(true);
          expect(res.body.data.access_token).toBeDefined();
          expect(res.body.data.refresh_token).toBeDefined();
        });
    });

    it('should fail with invalid refresh token', () => {
      return request(app.getHttpServer())
        .post('/api/auth/refresh')
        .send({
          refresh_token: 'invalid-token',
        })
        .expect(401)
        .expect((res) => {
          expect(res.body.success).toBe(false);
        });
    });
  });

  describe('Protected Routes', () => {
    let accessToken: string;

    beforeEach(async () => {
      const loginResponse = await request(app.getHttpServer())
        .post('/api/auth/login')
        .send({
          email: 'test@example.com',
          password: 'TestPassword123!',
        });
      accessToken = loginResponse.body.data.access_token;
    });

    it('should access protected route with valid token', () => {
      return request(app.getHttpServer())
        .get('/api/users')
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(200);
    });

    it('should fail to access protected route without token', () => {
      return request(app.getHttpServer())
        .get('/api/users')
        .expect(401);
    });

    it('should fail to access protected route with invalid token', () => {
      return request(app.getHttpServer())
        .get('/api/users')
        .set('Authorization', 'Bearer invalid-token')
        .expect(401);
    });
  });
});



