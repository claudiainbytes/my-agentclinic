import { IsInt, IsISO8601, Min } from 'class-validator';

export class CreateAppointmentDto {
  @IsInt({ message: 'agentId must be an integer' })
  @Min(1)
  agentId!: number;

  @IsInt({ message: 'therapyId must be an integer' })
  @Min(1)
  therapyId!: number;

  @IsISO8601({}, { message: 'scheduledAt must be a valid ISO 8601 date' })
  scheduledAt!: string;
}
