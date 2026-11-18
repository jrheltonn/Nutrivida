import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { AppModule } from '../src/app.module.js';

describe('Primeiro Acesso do Usuário (E2E)', () => {
  let app: INestApplication;

  const newPaciente = {
    nome: 'Maria Silva',
    email: 'maria.primeiroacesso@gmail.com',
    senha: 'Senha@123',
    data_nascimento: '15/05/1998',
    meta: 'EMAGRECIMENTO_DEFINICAO',
    peso_kg: 65.0,
    altura_cm: 168,
    cintura_cm: 70,
    quadril_cm: 94,
    gordura_percentual: 20.0,
    restricoes: [],
    preferencias: [],
  };

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('deve realizar a jornada completa de primeiro acesso (SignUp -> SignIn -> Acesso a Rota Protegida)', async () => {

    await request(app.getHttpServer())
      .post('/auth/signup/paciente')
      .send(newPaciente)
      .expect(201);

    const loginResponse = await request(app.getHttpServer())
      .post('/auth/signin')
      .send({
        email: newPaciente.email,
        senha: newPaciente.senha,
      })
      .expect(200);

    expect(loginResponse.body).toHaveProperty('access_token');
    const token = loginResponse.body.access_token;
    expect(typeof token).toBe('string');

    const profileResponse = await request(app.getHttpServer())
      .get('/paciente/me')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    expect(profileResponse.body.email).toBe(newPaciente.email);
  });

  it('deve bloquear acesso a rotas protegidas se o Bearer token for omitido ou inválido', async () => {
    await request(app.getHttpServer())
      .get('/paciente/me')
      .expect(401);

    await request(app.getHttpServer())
      .get('/paciente/me')
      .set('Authorization', 'Bearer token_invalido_123')
      .expect(401);
  });
});