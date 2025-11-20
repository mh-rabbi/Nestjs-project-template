import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { JwtService } from '@nestjs/jwt';
import { RegisterDto } from './dto/register.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private readonly jwtService: JwtService,
    ){}

    async register(registerDto: RegisterDto) {
        const hashedPassword  = await bcrypt.hash(registerDto.password, 10);

        return this.usersService.create({
            ...registerDto, // here i can also explicitely call the name, email
            password: hashedPassword, // it overrieds the password as i used spread operator
        }as any);
    }

    async login(email: string, password: string) {

        const user = await this.usersService.findByEmail(email);
        if(!user) throw new UnauthorizedException('Invalid Credentials');

        const match = await bcrypt.compare(password, user.password);
        if(!match) throw new UnauthorizedException('Invalid Credentials');

        const data = {userID: user.id, email: user.email};

        return {
            access_token: await this.jwtService.signAsync(data),
        };
    }

}
