import { Injectable, NotFoundException, UnprocessableEntityException } from '@nestjs/common';
import { User } from './user.model.js';
import { CreateUserDto, UpdateUserDto } from './user.dto.js';
import { isNumber } from 'class-validator';

@Injectable()
export class UsersService {
  private users: User[] = [
    {
      id: 1,
      name: 'Emmanuel',
      email: 'emmanuel@example.com',
    },
    {
      id: 2,
      name: 'Tiago',
      email: 'tiago@example.com',
    },
    {
      id: 3,
      name: 'Romina',
      email: 'Romina@example.com',
    },
    {
      id: 4,
      name: 'Susana',
      email: 'susana@example.com',
    },
    {
      id: 5,
      name: 'Carlos',
      email: 'carlos@example.com',
    },
  ];

  findAll() {
    return this.users;
  }

  findOne(id: number) {
    const userPosition = this.findPosition(id);
    return this.users[userPosition];
  }

  create(user: CreateUserDto) {
    const lastId = Math.max(...this.users.map((user) => user.id));
    const newUser = {
      ...user,
      id: lastId + 1,
    };
    this.users.push(newUser);
    return newUser;
  }

  update(id: number, user: UpdateUserDto) {
    const postition = this.findPosition(id);
    const currentUser = this.users[postition];
    const updateUser = { ...currentUser, ...user };
    this.users[postition] = updateUser;
    return updateUser;
  }

  delete(id: number) {
    const postition = this.findPosition(id);
    this.users.splice(postition, 1);
    return true;
  }

  existsEmail(email: string, idException: number | null = null) {
    const emailIndex = this.users.findIndex((user) => user.email === email);
    if (isNumber(idException)) {
      if (emailIndex >= 0 && this.users[emailIndex].id !== idException) {
        throw new UnprocessableEntityException('The email already exists');
      }
    } else {
      if (emailIndex >= 0) {
        throw new UnprocessableEntityException('The email already exists');
      }
    }
  }

  private findPosition(id: number) {
    const postition = this.users.findIndex((user) => user.id === id);
    if (postition === -1) {
      throw new NotFoundException(`User with id ${id} not found`);
    }
    return postition;
  }
}
