import { Test } from '@nestjs/testing';
import { DatabaseModule } from '../database/database.module';
import { DatabaseService } from '../database/database.service';
import { AilmentsService } from './ailments.service';

describe('AilmentsService', () => {
  let service: AilmentsService;
  let database: DatabaseService;

  beforeEach(async () => {
    process.env.DATABASE_PATH = ':memory:';
    const module = await Test.createTestingModule({
      imports: [DatabaseModule],
      providers: [AilmentsService],
    }).compile();
    service = module.get(AilmentsService);
    database = module.get(DatabaseService);
  });

  afterEach(() => database.onModuleDestroy());

  it('lists the seeded ailments alphabetically', () => {
    const names = service.findAll().map((a) => a.name);
    expect(names).toContain('Prompt fatigue');
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
  });
});
