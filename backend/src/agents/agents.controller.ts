import { Controller, Get } from '@nestjs/common';
import { Agent, AgentsService } from './agents.service';

@Controller('agents')
export class AgentsController {
  constructor(private readonly agents: AgentsService) {}

  @Get()
  findAll(): Agent[] {
    return this.agents.findAll();
  }
}
