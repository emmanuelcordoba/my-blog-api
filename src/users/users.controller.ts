import { Controller, Get, NotFoundException, Param } from '@nestjs/common';
import { get } from 'http';

interface User {
  id: string;
  name: string;
  email: string;
}

@Controller('users')
export class UsersController {
  private users: User[] = [
    {
      id: '1',
      name: 'Emmanuel',
      email: 'emmanuel@example.com',
    },
    {
      id: '2',
      name: 'Tiago',
      email: 'tiago@example.com',
    },
    {
      id: '3',
      name: 'Romina',
      email: 'Romina@example.com',
    },
    {
      id: '4',
      name: 'Susana',
      email: 'susana@example.com',
    },
    {
      id: '5',
      name: 'Carlos',
      email: 'carlos@example.com',
    },
  ];

  @Get() // GET /users
  getUsers() {
    return this.users;
  }

  @Get(':id') // GET /users/:id
  findUser(@Param('id') id: string) {
    const user = this.users.find((user) => user.id === id);
    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }
    return user;
  }
}
