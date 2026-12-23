import { Module } from '@nestjs/common';
import { AgentsModule } from './agents/agents.module';
import { AilmentsModule } from './ailments/ailments.module';
import { DatabaseModule } from './database/database.module';
import { HealthModule } from './health/health.module';

@Module({
  imports: [DatabaseModule, HealthModule, AgentsModule, AilmentsModule],
})
export class AppModule {}
