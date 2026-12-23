import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';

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
}
