import { Module } from '@nestjs/common';
import { AilmentsController } from './ailments.controller';
import { AilmentsService } from './ailments.service';

@Module({
  controllers: [AilmentsController],
  providers: [AilmentsService],
  exports: [AilmentsService],
})
export class AilmentsModule {}
