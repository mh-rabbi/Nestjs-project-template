import { Test, TestingModule } from '@nestjs/testing';
import { MedicineReminderService } from './medicine-reminder.service';

describe('MedicineReminderService', () => {
  let service: MedicineReminderService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MedicineReminderService],
    }).compile();

    service = module.get<MedicineReminderService>(MedicineReminderService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
