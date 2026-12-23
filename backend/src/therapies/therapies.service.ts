import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';

export interface Therapy {
  id: number;
  name: string;
  description: string;
  durationMinutes: number;
}

interface TherapyRow {
  id: number;
  name: string;
  description: string;
  duration_minutes: number;
}

export const toTherapy = (row: TherapyRow): Therapy => ({
  id: row.id,
  name: row.name,
  description: row.description,
  durationMinutes: row.duration_minutes,
});

@Injectable()
export class TherapiesService {
  constructor(private readonly database: DatabaseService) {}

  findAll(): Therapy[] {
    const rows = this.database.db
      .prepare('SELECT * FROM therapies ORDER BY name COLLATE NOCASE')
      .all() as TherapyRow[];
    return rows.map(toTherapy);
  }
}
