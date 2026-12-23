import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { CreateAgentDto } from './create-agent.dto';

export interface Agent {
  id: number;
  name: string;
  description: string;
  createdAt: string;
}

interface AgentRow {
  id: number;
  name: string;
  description: string;
  created_at: string;
}

export const toAgent = (row: AgentRow): Agent => ({
  id: row.id,
  name: row.name,
  description: row.description,
  createdAt: row.created_at,
});

@Injectable()
export class AgentsService {
  constructor(private readonly database: DatabaseService) {}

  findAll(): Agent[] {
    const rows = this.database.db
      .prepare('SELECT * FROM agents ORDER BY name COLLATE NOCASE, id')
      .all() as AgentRow[];
    return rows.map(toAgent);
  }

  create(dto: CreateAgentDto): Agent {
    const { lastInsertRowid } = this.database.db
      .prepare('INSERT INTO agents (name, description) VALUES (?, ?)')
      .run(dto.name, dto.description ?? '');
    const row = this.database.db
      .prepare('SELECT * FROM agents WHERE id = ?')
      .get(lastInsertRowid) as AgentRow;
    return toAgent(row);
  }

  findOne(id: number): Agent {
    const row = this.database.db
      .prepare('SELECT * FROM agents WHERE id = ?')
      .get(id) as AgentRow | undefined;
    if (!row) {
      throw new NotFoundException(`Agent ${id} not found`);
    }
    return toAgent(row);
  }
}
