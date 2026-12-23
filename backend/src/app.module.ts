import { Module } from '@nestjs/common';
import { AgentsModule } from './agents/agents.module';
import { AilmentsModule } from './ailments/ailments.module';
import { AppointmentsModule } from './appointments/appointments.module';
import { DatabaseModule } from './database/database.module';
import { HealthModule } from './health/health.module';
import { TherapiesModule } from './therapies/therapies.module';

@Module({
  imports: [
    DatabaseModule,
    HealthModule,
    AgentsModule,
    AilmentsModule,
    TherapiesModule,
    AppointmentsModule,
  ],
})
export class AppModule {}
