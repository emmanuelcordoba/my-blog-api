import { Body, Controller, Delete, Get, HttpException, HttpStatus, NotFoundException, Param, Patch, Post } from '@nestjs/common';
import { isNumber } from '@nestjs/common/internal';

interface User {
  id: number;
  name: string;
  email: string;
}

@Controller('users')
export class UsersController {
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

  @Get() // GET /users
  getUsers() {
    return this.users;
  }

  @Get(':id') // GET /users/:id
  findUser(@Param('id') id: string) {
    const idInt = parseInt(id);
    const user = this.users.find((user) => user.id === idInt);
    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }
    return user;
  }

  @Post()
  createUser(@Body() body: User) {

    this.validateEmail(body.email);

    const lastId = Math.max(...this.users.map((user) => user.id));

    const newUser = {
      ...body,
      id: lastId + 1,
    };
    this.users.push(newUser);
    return newUser;
  }

  @Patch(':id')
  updateUser(@Param('id') id: string, @Body() body: User) {
    const idInt = parseInt(id);

    if(body?.email){
      this.validateEmail(body.email, idInt);
    }


    const postition = this.users.findIndex((user) => user.id === idInt);
    if (postition === -1) {
      throw new NotFoundException(`User with id ${id} not found`);
    }

    const currentUser = this.users[postition];
    const updateUser = { ...currentUser, ...body };
    this.users[postition] = updateUser;
    return { message: 'User updated' };
  }

  @Delete(':id')
  deleteUser(@Param('id') id: string) {
    const idInt = parseInt(id);
    const postition = this.users.findIndex((user) => user.id === idInt);
    if (postition === -1) {
      throw new NotFoundException(`User with id ${id} not found`);
    }
    this.users.splice(postition, 1);
    return { message: 'User deleted' };
  }

  validateEmail(email: string, idException: number | null = null){
    if (!this.isEmailValid(email)) {
      throw new HttpException(
        'The email is invalid',
        HttpStatus.UNPROCESSABLE_ENTITY,
      );
    }

    const emailIndex = this.users.findIndex(
      (user) => user.email === email,
    );
    if(isNumber(idException))
    {
      if (emailIndex >= 0 && this.users[emailIndex].id !== idException) {
        throw new HttpException(
          'The email already exists',
          HttpStatus.UNPROCESSABLE_ENTITY,
        );
      }
    } else {
      if (emailIndex >= 0) {
        throw new HttpException(
          'The email already exists',
          HttpStatus.UNPROCESSABLE_ENTITY,
        );
      }
    }
  }

  isEmailValid(email: string) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}
