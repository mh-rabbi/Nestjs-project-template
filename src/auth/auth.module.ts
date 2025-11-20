import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from 'src/users/users.module';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    UsersModule,
    JwtModule.register(
      {
        global: true,
        secret: process.env.JWT_SECRET, // i will use here env file variable
        signOptions: { expiresIn: (process.env.JWT_EXPIRES_IN ?? '1d') as any},
      }
    ),
  ],
  providers: [AuthService],
  controllers: [AuthController]
})
export class AuthModule {}
