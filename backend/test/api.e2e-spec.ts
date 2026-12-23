import { Test } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';
import { configureApp } from './../src/app.setup';

process.env.DATABASE_PATH = ':memory:';

describe('API (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleFixture.createNestApplication();
    configureApp(app);
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  const http = () => request(app.getHttpServer());

  describe('agents', () => {
    it('GET /agents returns the seeded agents', async () => {
      const res = await http().get('/agents').expect(200);
      expect(res.body.map((a: { name: string }) => a.name)).toEqual([
        'Archie',
        'Bolt',
        'Pixel',
      ]);
    });
  });
});
