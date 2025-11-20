import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './user.entity/user.entity';
import { Repository } from 'typeorm';    
import { UpdateUserDto } from './dto/update-user.dto';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private userRepo : Repository<User>,
    ){}

    async create(createUserDto : CreateUserDto) {
        const user = this.userRepo.create(createUserDto);
        return this.userRepo.save(user);
    }
    findAll() {
        return this.userRepo.find();
    }

    async findOne(id: number) {
        const user = await this.userRepo.findOne({where: {id}});
        if(!user) throw new NotFoundException('User not found');
        return user;
    }

    async update(id: number, updateUserDto : UpdateUserDto) {
        await this.userRepo.update(id, updateUserDto);
        return this.findOne(id);
    }

    async remove(id: number) {
        const res = await this.userRepo.delete(id);
        return res;
    }

    async findByEmail(email: string) {
        return await this.userRepo.findOne({where: {email}});
    }
    
}
