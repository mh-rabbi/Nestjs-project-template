

import { Body, Controller, Delete, Get, Param, Patch, Post, Put } from '@nestjs/common';
import { MedicineReminderService } from './medicine-reminder.service';
import { CreateMedicineReminderDto } from './dto/create-medicine-reminder.dto';
import { UpdateMedicineReminderDto } from './dto/update-medicine-reminder.dto';

@Controller('medicine-reminder')
export class MedicineReminderController {
  constructor(private readonly medicineReminderService: MedicineReminderService) {}

  @Post()
  create(@Body() createMedicineReminderDto: CreateMedicineReminderDto) {
    return this.medicineReminderService.create(createMedicineReminderDto);
  }

  @Get()
  findAll() {
    return this.medicineReminderService.findAll();
  }

  @Get('active')
  findActive() {
    return this.medicineReminderService.findActive();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.medicineReminderService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateMedicineReminderDto: UpdateMedicineReminderDto,
  ) {
    return this.medicineReminderService.update(+id, updateMedicineReminderDto);
  }

  @Put(':id/toggle')
  toggleActive(@Param('id') id: string) {
    return this.medicineReminderService.toggleActive(+id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.medicineReminderService.remove(+id);
  }
}