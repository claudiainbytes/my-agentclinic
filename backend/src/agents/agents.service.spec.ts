import { Test } from '@nestjs/testing';
import { DatabaseModule } from '../database/database.module';
import { DatabaseService } from '../database/database.service';
import { AgentsService } from './agents.service';

describe('AgentsService', () => {
  let service: AgentsService;
  let database: DatabaseService;

  beforeEach(async () => {
    process.env.DATABASE_PATH = ':memory:';
    const module = await Test.createTestingModule({
      imports: [DatabaseModule],
      providers: [AgentsService],
    }).compile();
    service = module.get(AgentsService);
    database = module.get(DatabaseService);
  });

  afterEach(() => database.onModuleDestroy());

  it('lists the seeded agents', () => {
    const agents = service.findAll();
    expect(agents.map((a) => a.name)).toEqual(['Archie', 'Bolt', 'Pixel']);
    expect(agents[0]).toEqual(
      expect.objectContaining({
        id: expect.any(Number),
        createdAt: expect.any(String),
      }),
    );
  });
});
