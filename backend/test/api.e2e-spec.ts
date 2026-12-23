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
  const bodyOf = <T>(res: { body: unknown }): T => res.body as T;

  describe('agents', () => {
    it('GET /agents returns the seeded agents', async () => {
      const res = await http().get('/agents').expect(200);
      expect(bodyOf<{ name: string }[]>(res).map((a) => a.name)).toEqual([
        'Archie',
        'Bolt',
        'Pixel',
      ]);
    });

    it('POST /agents creates an agent that shows in the list', async () => {
      const res = await http()
        .post('/agents')
        .send({ name: '  Nova  ', description: 'Overworked' })
        .expect(201);
      const agent = bodyOf<{ id: number; name: string; description: string }>(
        res,
      );
      expect(typeof agent.id).toBe('number');
      expect(agent.name).toBe('Nova');
      expect(agent.description).toBe('Overworked');
      const list = await http().get('/agents').expect(200);
      expect(bodyOf<{ name: string }[]>(list).map((a) => a.name)).toContain(
        'Nova',
      );
    });

    it('GET /agents/:id returns one agent', async () => {
      const res = await http().get('/agents/1').expect(200);
      expect(bodyOf<{ name: string }>(res).name).toBe('Pixel');
    });

    it('GET /agents/:id includes the agent ailments', async () => {
      const res = await http().get('/agents/1').expect(200);
      const names = bodyOf<{ ailments: { name: string }[] }>(res).ailments.map(
        (a) => a.name,
      );
      expect(names).toEqual(['Misunderstood intent', 'Prompt fatigue']);
    });

    it('a newly created agent has no ailments', async () => {
      const created = await http()
        .post('/agents')
        .send({ name: 'Nova' })
        .expect(201);
      const id = bodyOf<{ id: number }>(created).id;
      const res = await http().get(`/agents/${id}`).expect(200);
      expect(bodyOf<{ ailments: unknown[] }>(res).ailments).toEqual([]);
    });

    it('GET /agents/:id returns 404 for an unknown or invalid id', async () => {
      await http().get('/agents/999').expect(404);
      await http().get('/agents/abc').expect(404);
    });

    it('POST /agents without a name returns 400', async () => {
      await http().post('/agents').send({ description: 'x' }).expect(400);
    });

    it('POST /agents with a blank name returns 400', async () => {
      const res = await http()
        .post('/agents')
        .send({ name: '   ' })
        .expect(400);
      expect(bodyOf<{ message: string[] }>(res).message).toContain(
        'name should not be empty',
      );
    });
  });

  describe('ailments', () => {
    it('GET /ailments returns the seeded ailments', async () => {
      const res = await http().get('/ailments').expect(200);
      const ailments = bodyOf<{ id: number; name: string }[]>(res);
      expect(ailments.length).toBeGreaterThan(0);
      expect(ailments.map((a) => a.name)).toContain('Hallucination guilt');
    });
  });

  describe('therapies and ailments', () => {
    it('GET /ailments/:id lists the therapies that address the ailment', async () => {
      const list = await http().get('/ailments').expect(200);
      const prompt = bodyOf<{ id: number; name: string }[]>(list).find(
        (a) => a.name === 'Prompt fatigue',
      );
      const res = await http().get(`/ailments/${prompt!.id}`).expect(200);
      const names = bodyOf<{ therapies: { name: string }[] }>(
        res,
      ).therapies.map((t) => t.name);
      expect(names).toEqual([
        'Clarifying-question coaching',
        'Context window stretching',
        'Rate-limit meditation',
      ]);
    });

    it('GET /ailments/:id returns 404 for an unknown id', async () => {
      await http().get('/ailments/999').expect(404);
    });

    it('GET /therapies includes the ailments each therapy addresses', async () => {
      const res = await http().get('/therapies').expect(200);
      const grounding = bodyOf<
        { name: string; ailments: { name: string }[] }[]
      >(res).find((t) => t.name === 'Grounding in facts');
      expect(grounding!.ailments.map((a) => a.name)).toEqual([
        'Hallucination guilt',
      ]);
    });
  });

  describe('therapies', () => {
    it('GET /therapies returns the seeded therapies', async () => {
      const res = await http().get('/therapies').expect(200);
      const therapies =
        bodyOf<{ name: string; durationMinutes: number }[]>(res);
      expect(therapies.map((t) => t.name)).toContain('Grounding in facts');
      expect(therapies[0].durationMinutes).toBeGreaterThan(0);
    });
  });

  describe('appointments', () => {
    const booking = {
      agentId: 1,
      therapyId: 2,
      scheduledAt: '2027-01-05T10:00:00Z',
    };

    it('POST /appointments books an appointment', async () => {
      const res = await http().post('/appointments').send(booking).expect(201);
      const appointment = bodyOf<{
        id: number;
        scheduledAt: string;
        agent: { name: string };
        therapy: { name: string };
      }>(res);
      expect(typeof appointment.id).toBe('number');
      expect(appointment.scheduledAt).toBe('2027-01-05T10:00:00.000Z');
      expect(appointment.agent.name).toBe('Pixel');
      expect(appointment.therapy.name).toBe('Grounding in facts');
    });

    it('GET /appointments lists bookings ordered by time', async () => {
      await http()
        .post('/appointments')
        .send({ ...booking, scheduledAt: '2027-02-01T09:00:00Z' })
        .expect(201);
      await http().post('/appointments').send(booking).expect(201);
      const res = await http().get('/appointments').expect(200);
      const times = bodyOf<{ scheduledAt: string }[]>(res).map(
        (a) => a.scheduledAt,
      );
      expect(times).toEqual([
        '2027-01-05T10:00:00.000Z',
        '2027-02-01T09:00:00.000Z',
      ]);
    });

    it('GET /appointments/:id returns agent, therapy and time', async () => {
      const created = await http()
        .post('/appointments')
        .send(booking)
        .expect(201);
      const id = bodyOf<{ id: number }>(created).id;
      const res = await http().get(`/appointments/${id}`).expect(200);
      const appointment = bodyOf<{
        scheduledAt: string;
        agent: { name: string };
        therapy: { name: string; durationMinutes: number };
      }>(res);
      expect(appointment.scheduledAt).toBe('2027-01-05T10:00:00.000Z');
      expect(appointment.agent.name).toBe('Pixel');
      expect(appointment.therapy.name).toBe('Grounding in facts');
      expect(appointment.therapy.durationMinutes).toBe(60);
    });

    it('GET /appointments/:id returns 404 for an unknown id', async () => {
      await http().get('/appointments/999').expect(404);
    });

    it('GET /appointments is empty before anything is booked', async () => {
      const res = await http().get('/appointments').expect(200);
      expect(bodyOf<unknown[]>(res)).toEqual([]);
    });

    it('POST /appointments rejects an invalid time', async () => {
      await http()
        .post('/appointments')
        .send({ ...booking, scheduledAt: 'tomorrow-ish' })
        .expect(400);
      await http()
        .post('/appointments')
        .send({ agentId: 1, therapyId: 2 })
        .expect(400);
    });

    it('POST /appointments rejects an unknown agent or therapy', async () => {
      await http()
        .post('/appointments')
        .send({ ...booking, agentId: 999 })
        .expect(400);
      await http()
        .post('/appointments')
        .send({ ...booking, therapyId: 999 })
        .expect(400);
    });
  });
});
