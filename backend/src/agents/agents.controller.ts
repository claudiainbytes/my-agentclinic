import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreateAgentDto } from './create-agent.dto';
import { type Agent, AgentsService } from './agents.service';

@Controller('agents')
export class AgentsController {
  constructor(private readonly agents: AgentsService) {}

  @Get()
  findAll(): Agent[] {
    return this.agents.findAll();
  }

  @Post()
  create(@Body() dto: CreateAgentDto): Agent {
    return this.agents.create(dto);
  }
}
