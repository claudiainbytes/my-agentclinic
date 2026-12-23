import { BadRequestException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { DatabaseModule } from '../database/database.module';
import { DatabaseService } from '../database/database.service';
import { AppointmentsService } from './appointments.service';

describe('AppointmentsService', () => {
  let service: AppointmentsService;
  let database: DatabaseService;

  beforeEach(async () => {
    process.env.DATABASE_PATH = ':memory:';
    const module = await Test.createTestingModule({
      imports: [DatabaseModule],
      providers: [AppointmentsService],
    }).compile();
    service = module.get(AppointmentsService);
    database = module.get(DatabaseService);
  });

  afterEach(() => database.onModuleDestroy());

  it('saves a booking and returns it with agent and therapy', () => {
    const appointment = service.create({
      agentId: 1,
      therapyId: 1,
      scheduledAt: '2027-01-05T10:00:00Z',
    });
    expect(appointment.scheduledAt).toBe('2027-01-05T10:00:00.000Z');
    expect(appointment.agent.name).toBe('Pixel');
    expect(appointment.therapy.id).toBe(1);
    const row = database.db
      .prepare('SELECT COUNT(*) AS n FROM appointments')
      .get() as { n: number };
    expect(row.n).toBe(1);
  });

  it('rejects an unknown agent or therapy', () => {
    const when = '2027-01-05T10:00:00Z';
    expect(() =>
      service.create({ agentId: 999, therapyId: 1, scheduledAt: when }),
    ).toThrow(BadRequestException);
    expect(() =>
      service.create({ agentId: 1, therapyId: 999, scheduledAt: when }),
    ).toThrow(BadRequestException);
  });
});
