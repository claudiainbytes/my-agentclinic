import {
  Body,
  Controller,
  Get,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { CreateAgentDto } from './create-agent.dto';
import {
  type Agent,
  type AgentWithAilments,
  AgentsService,
} from './agents.service';

@Controller('agents')
export class AgentsController {
  constructor(private readonly agents: AgentsService) {}

  @Get()
  findAll(): Agent[] {
    return this.agents.findAll();
  }

  @Get(':id')
  findOne(
    @Param(
      'id',
      new ParseIntPipe({ errorHttpStatusCode: HttpStatus.NOT_FOUND }),
    )
    id: number,
  ): AgentWithAilments {
    return this.agents.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateAgentDto): Agent {
    return this.agents.create(dto);
  }
}
