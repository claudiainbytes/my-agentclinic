import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { CreateAppointmentDto } from './create-appointment.dto';

export interface Appointment {
  id: number;
  scheduledAt: string;
  createdAt: string;
  agent: { id: number; name: string };
  therapy: { id: number; name: string; durationMinutes: number };
}

interface AppointmentRow {
  id: number;
  scheduled_at: string;
  created_at: string;
  agent_id: number;
  agent_name: string;
  therapy_id: number;
  therapy_name: string;
  duration_minutes: number;
}

const SELECT = `
  SELECT ap.id, ap.scheduled_at, ap.created_at,
         ag.id AS agent_id, ag.name AS agent_name,
         th.id AS therapy_id, th.name AS therapy_name, th.duration_minutes
  FROM appointments ap
  JOIN agents ag ON ag.id = ap.agent_id
  JOIN therapies th ON th.id = ap.therapy_id`;

const toAppointment = (row: AppointmentRow): Appointment => ({
  id: row.id,
  scheduledAt: row.scheduled_at,
  createdAt: row.created_at,
  agent: { id: row.agent_id, name: row.agent_name },
  therapy: {
    id: row.therapy_id,
    name: row.therapy_name,
    durationMinutes: row.duration_minutes,
  },
});

@Injectable()
export class AppointmentsService {
  constructor(private readonly database: DatabaseService) {}

  findAll(): Appointment[] {
    const rows = this.database.db
      .prepare(`${SELECT} ORDER BY ap.scheduled_at, ap.id`)
      .all() as AppointmentRow[];
    return rows.map(toAppointment);
  }

  create(dto: CreateAppointmentDto): Appointment {
    const { db } = this.database;
    const exists = (table: 'agents' | 'therapies', id: number) =>
      db.prepare(`SELECT 1 FROM ${table} WHERE id = ?`).get(id) !== undefined;

    if (!exists('agents', dto.agentId)) {
      throw new BadRequestException(`Unknown agent ${dto.agentId}`);
    }
    if (!exists('therapies', dto.therapyId)) {
      throw new BadRequestException(`Unknown therapy ${dto.therapyId}`);
    }
    const scheduledAt = new Date(dto.scheduledAt);
    if (Number.isNaN(scheduledAt.getTime())) {
      throw new BadRequestException(
        'scheduledAt must be a valid ISO 8601 date',
      );
    }

    const { lastInsertRowid } = db
      .prepare(
        'INSERT INTO appointments (agent_id, therapy_id, scheduled_at) VALUES (?, ?, ?)',
      )
      .run(dto.agentId, dto.therapyId, scheduledAt.toISOString());
    return this.get(Number(lastInsertRowid));
  }

  private get(id: number): Appointment {
    const row = this.database.db
      .prepare(`${SELECT} WHERE ap.id = ?`)
      .get(id) as AppointmentRow | undefined;
    if (!row) {
      throw new NotFoundException(`Appointment ${id} not found`);
    }
    return toAppointment(row);
  }
}
