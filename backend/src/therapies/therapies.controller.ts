import { Controller, Get } from '@nestjs/common';
import {
  type TherapyWithAilments,
  TherapiesService,
} from './therapies.service';

@Controller('therapies')
export class TherapiesController {
  constructor(private readonly therapies: TherapiesService) {}

  @Get()
  findAll(): TherapyWithAilments[] {
    return this.therapies.findAll();
  }
}
