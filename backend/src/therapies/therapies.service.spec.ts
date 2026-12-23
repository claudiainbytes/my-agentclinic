import { Test } from '@nestjs/testing';
import { DatabaseModule } from '../database/database.module';
import { DatabaseService } from '../database/database.service';
import { TherapiesService } from './therapies.service';

describe('TherapiesService', () => {
  let service: TherapiesService;
  let database: DatabaseService;

  beforeEach(async () => {
    process.env.DATABASE_PATH = ':memory:';
    const module = await Test.createTestingModule({
      imports: [DatabaseModule],
      providers: [TherapiesService],
    }).compile();
    service = module.get(TherapiesService);
    database = module.get(DatabaseService);
  });

  afterEach(() => database.onModuleDestroy());

  it('lists the seeded therapies with durations', () => {
    const therapies = service.findAll();
    expect(therapies.map((t) => t.name)).toContain('Rate-limit meditation');
    expect(therapies.every((t) => t.durationMinutes > 0)).toBe(true);
  });
});
