import { Body, Controller, Get, Post } from '@nestjs/common';
import { type Appointment, AppointmentsService } from './appointments.service';
import { CreateAppointmentDto } from './create-appointment.dto';

@Controller('appointments')
export class AppointmentsController {
  constructor(private readonly appointments: AppointmentsService) {}

  @Get()
  findAll(): Appointment[] {
    return this.appointments.findAll();
  }

  @Post()
  create(@Body() dto: CreateAppointmentDto): Appointment {
    return this.appointments.create(dto);
  }
}
