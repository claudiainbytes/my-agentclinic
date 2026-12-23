import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';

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
}
