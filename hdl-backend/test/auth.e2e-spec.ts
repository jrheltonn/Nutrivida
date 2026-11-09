import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { AppModule } from '../src/app.module.js';

describe('Auth System (E2E)', () => {
  let app: INestApplication;

  const samplePaciente = {
    nome: 'João Carlos',
    email: 'joao.carlos123@gmail.com',
    senha: 'Senha@123',
    data_nascimento: '28/03/2007',
    meta: 'EMAGRECIMENTO_DEFINICAO',
    peso_kg: 78.5,
    altura_cm: 175,
    cintura_cm: 82,
    quadril_cm: 96,
    gordura_percentual: 14.5,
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

  describe('POST /auth/signup/paciente', () => {
    it('deve cadastrar um novo paciente com sucesso e retornar status 201', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/signup/paciente')
        .send(samplePaciente)
        .expect(201);

      expect(response.body).toBeDefined();
    });

    it('deve rejeitar o cadastro com 400 Bad Request se o e-mail for inválido', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/signup/paciente')
        .send({
          ...samplePaciente,
          email: 'email_invalido.com',
        })
        .expect(400);

      expect(response.body.message).toBeDefined();
    });

    it('deve rejeitar tentativa de cadastro duplicado com 409 Conflict ou 400 Bad Request', async () => {
      await request(app.getHttpServer())
        .post('/auth/signup/paciente')
        .send({
          ...samplePaciente,
          email: 'duplicado@gmail.com',
        })
        .expect(201);

      await request(app.getHttpServer())
        .post('/auth/signup/paciente')
        .send({
          ...samplePaciente,
          email: 'duplicado@gmail.com',
        })
        .expect((res) => {
          expect([400, 409]).toContain(res.status);
        });
    });
  });

  describe('POST /auth/signin', () => {
    it('deve autenticar o usuário e retornar o token JWT com status 200', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/signin')
        .send({
          email: samplePaciente.email,
          senha: samplePaciente.senha,
        })
        .expect(200);

      expect(response.body).toHaveProperty('access_token');
    });

    it('deve retornar status 401 Unauthorized para senha incorreta', async () => {
      await request(app.getHttpServer())
        .post('/auth/signin')
        .send({
          email: samplePaciente.email,
          senha: 'SenhaIncorreta#123',
        })
        .expect(401);
    });

    it('deve retornar status 401 Unauthorized para e-mail não cadastrado', async () => {
      await request(app.getHttpServer())
        .post('/auth/signin')
        .send({
          email: 'nao.existe@gmail.com',
          senha: 'Senha@123',
        })
        .expect(401);
    });
  });
});