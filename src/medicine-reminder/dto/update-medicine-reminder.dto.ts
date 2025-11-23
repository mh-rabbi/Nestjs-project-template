
import { PartialType } from '@nestjs/mapped-types';
import { CreateMedicineReminderDto } from './create-medicine-reminder.dto';

export class UpdateMedicineReminderDto extends PartialType(CreateMedicineReminderDto) {}