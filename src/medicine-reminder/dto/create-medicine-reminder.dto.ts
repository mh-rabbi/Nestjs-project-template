

import { ArrayMinSize, IsArray, IsBoolean, IsDateString, IsNotEmpty, IsNumber, IsOptional, IsString, Matches } from 'class-validator';

export class CreateMedicineReminderDto {
  @IsString()
  @IsNotEmpty()
  @Matches(/^([01]\d|2[0-3]):([0-5]\d):([0-5]\d)$/, {
    message: 'alarm_time must be in HH:MM:SS format',
  })
  alarm_time: string;

  @IsArray()
  @ArrayMinSize(1, { message: 'At least one medicine name is required' })
  @IsString({ each: true })
  medicine_name: string[];

  @IsNumber()
  @IsNotEmpty()
  duration: number;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;

  @IsDateString()
  @IsNotEmpty()
  startDate: string;

  @IsDateString()
  @IsNotEmpty()
  endDate: string;
}