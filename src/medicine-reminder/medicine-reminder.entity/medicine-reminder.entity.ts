
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('Medicine_reminder')
export class MedicineReminder {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'time' })
  alarm_time: string;

  @Column('simple-array')
  medicine_name: string[];

  @Column()
  duration: number; // duration in days

  @Column({ default: true })
  isActive: boolean;

  @Column({ type: 'date' })
  startDate: Date;

  @Column({ type: 'date' })
  endDate: Date;
}