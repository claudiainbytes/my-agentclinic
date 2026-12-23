import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';

export interface AilmentTherapy {
  id: number;
  name: string;
  description: string;
  durationMinutes: number;
}

export interface AilmentWithTherapies extends Ailment {
  therapies: AilmentTherapy[];
}

export interface Ailment {
  id: number;
  name: string;
  description: string;
}

@Injectable()
export class AilmentsService {
  constructor(private readonly database: DatabaseService) {}

  findAll(): Ailment[] {
    return this.database.db
      .prepare(
        'SELECT id, name, description FROM ailments ORDER BY name COLLATE NOCASE',
      )
      .all() as Ailment[];
  }

  findOne(id: number): AilmentWithTherapies {
    const ailment = this.database.db
      .prepare('SELECT id, name, description FROM ailments WHERE id = ?')
      .get(id) as Ailment | undefined;
    if (!ailment) {
      throw new NotFoundException(`Ailment ${id} not found`);
    }
    const therapies = this.database.db
      .prepare(
        `SELECT t.id, t.name, t.description, t.duration_minutes AS durationMinutes
         FROM therapies t
         JOIN therapy_ailments ta ON ta.therapy_id = t.id
         WHERE ta.ailment_id = ?
         ORDER BY t.name COLLATE NOCASE`,
      )
      .all(id) as AilmentTherapy[];
    return { ...ailment, therapies };
  }
}
