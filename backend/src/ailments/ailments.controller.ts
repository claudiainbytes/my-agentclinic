import { Controller, Get } from '@nestjs/common';
import { type Ailment, AilmentsService } from './ailments.service';

@Controller('ailments')
export class AilmentsController {
  constructor(private readonly ailments: AilmentsService) {}

  @Get()
  findAll(): Ailment[] {
    return this.ailments.findAll();
  }
}
