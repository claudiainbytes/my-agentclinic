import {
  Controller,
  Get,
  HttpStatus,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import {
  type Ailment,
  type AilmentWithTherapies,
  AilmentsService,
} from './ailments.service';

@Controller('ailments')
export class AilmentsController {
  constructor(private readonly ailments: AilmentsService) {}

  @Get()
  findAll(): Ailment[] {
    return this.ailments.findAll();
  }

  @Get(':id')
  findOne(
    @Param(
      'id',
      new ParseIntPipe({ errorHttpStatusCode: HttpStatus.NOT_FOUND }),
    )
    id: number,
  ): AilmentWithTherapies {
    return this.ailments.findOne(id);
  }
}
