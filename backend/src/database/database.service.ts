import { Injectable, OnModuleDestroy } from '@nestjs/common';
import Database from 'better-sqlite3';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { SCHEMA } from './schema';
import { seed } from './seed';

export const DEFAULT_DB_PATH = 'data/agentclinic.db';

@Injectable()
export class DatabaseService implements OnModuleDestroy {
  readonly db: Database.Database;

  constructor() {
    const path = process.env.DATABASE_PATH ?? DEFAULT_DB_PATH;
    if (path !== ':memory:') {
      mkdirSync(dirname(path), { recursive: true });
    }
    this.db = new Database(path);
    this.db.pragma('foreign_keys = ON');
    this.db.exec(SCHEMA);
    seed(this.db);
  }

  onModuleDestroy(): void {
    this.db.close();
  }
}
