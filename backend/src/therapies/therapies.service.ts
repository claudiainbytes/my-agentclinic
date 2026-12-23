import { Injectable } from '@nestjs/common';
import type { Ailment } from '../ailments/ailments.service';
import { DatabaseService } from '../database/database.service';

export interface Therapy {
  id: number;
  name: string;
  description: string;
  durationMinutes: number;
}

export interface TherapyWithAilments extends Therapy {
  ailments: Ailment[];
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

  findAll(): TherapyWithAilments[] {
    const rows = this.database.db
      .prepare('SELECT * FROM therapies ORDER BY name COLLATE NOCASE')
      .all() as TherapyRow[];
    const ailmentsOf = this.database.db.prepare(
      `SELECT a.id, a.name, a.description
       FROM ailments a
       JOIN therapy_ailments ta ON ta.ailment_id = a.id
       WHERE ta.therapy_id = ?
       ORDER BY a.name COLLATE NOCASE`,
    );
    return rows.map((row) => ({
      ...toTherapy(row),
      ailments: ailmentsOf.all(row.id) as Ailment[],
    }));
  }
}
