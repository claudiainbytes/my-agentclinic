import { Controller, Get } from '@nestjs/common';
import { type Therapy, TherapiesService } from './therapies.service';

@Controller('therapies')
export class TherapiesController {
  constructor(private readonly therapies: TherapiesService) {}

  @Get()
  findAll(): Therapy[] {
    return this.therapies.findAll();
  }
}
