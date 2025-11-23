import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateMedicineReminderDto } from './dto/create-medicine-reminder.dto';
import { UpdateMedicineReminderDto } from './dto/update-medicine-reminder.dto';
import { MedicineReminder } from './medicine-reminder.entity/medicine-reminder.entity';

@Injectable()
export class MedicineReminderService {
  constructor(
    @InjectRepository(MedicineReminder)
    private medicineReminderRepo: Repository<MedicineReminder>,
  ) {}

  async create(createMedicineReminderDto: CreateMedicineReminderDto) {
    const medicineReminder = this.medicineReminderRepo.create(createMedicineReminderDto);
    return this.medicineReminderRepo.save(medicineReminder);
  }

  findAll() {
    return this.medicineReminderRepo.find();
  }

  async findActive() {
    return this.medicineReminderRepo.find({
      where: { isActive: true },
    });
  }

  async findOne(id: number) {
    const medicineReminder = await this.medicineReminderRepo.findOne({ where: { id } });
    if (!medicineReminder) throw new NotFoundException('Medicine reminder not found');
    return medicineReminder;
  }

  async update(id: number, updateMedicineReminderDto: UpdateMedicineReminderDto) {
    await this.medicineReminderRepo.update(id, updateMedicineReminderDto);
    return this.findOne(id);
  }

  async remove(id: number) {
    const res = await this.medicineReminderRepo.delete(id);
    if (res.affected === 0) {
      throw new NotFoundException('Medicine reminder not found');
    }
    return res;
  }

  async toggleActive(id: number) {
    const reminder = await this.findOne(id);
    reminder.isActive = !reminder.isActive;
    return this.medicineReminderRepo.save(reminder);
  }
}