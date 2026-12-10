import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto, UpdateUserDto } from './user.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity.js';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {

  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async findAll() {
    return await this.usersRepository.find();
  }

  async findOne(id: number) {
    return await this.getById(id);
  }

  async create(user: CreateUserDto) {
    try {
      return await this.usersRepository.save(user);
    } catch {
      throw new BadRequestException('Error creating user');
    }
  }

  async update(id: number, userChanges: UpdateUserDto) {
    try {
      const user = await this.getById(id);
      const userUpdated = await this.usersRepository.merge(user, userChanges);
      return await this.usersRepository.save(userUpdated);
    } catch {

      throw new BadRequestException('Error updating user');
    }
  }

  async delete(id: number) {
    return this.usersRepository.delete(id);
  }

  private async getById(id: number){
    const user = await this.usersRepository.findOneBy({ id });
    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }
    return user;
  }
}
