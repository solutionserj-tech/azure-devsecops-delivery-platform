import { Test } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('Tasks API (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api');
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('GET /api/health returns 200', async () => {
    const res = await request(app.getHttpServer())
      .get('/api/health')
      .expect(200);
    expect(res.body).toMatchObject({ status: 'healthy' });
  });

  it('POST /api/tasks creates a task that GET /api/tasks lists', async () => {
    const created = await request(app.getHttpServer())
      .post('/api/tasks')
      .send({ title: 'From e2e' })
      .expect(201);
    const list = await request(app.getHttpServer())
      .get('/api/tasks')
      .expect(200);
    expect(list.body).toContainEqual(created.body);
  });
});
