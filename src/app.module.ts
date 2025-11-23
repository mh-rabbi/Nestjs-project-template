import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { MedicineReminderModule } from './medicine-reminder/medicine-reminder.module';

@Module({
  imports: [
     TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root_rabbi',
      password: 'Rabbi@1234',
      database: 'nestdb',
      autoLoadEntities: true,
      synchronize: true,  // only for development!
    }),
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',

    }),
     UsersModule,
     AuthModule,
     MedicineReminderModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
