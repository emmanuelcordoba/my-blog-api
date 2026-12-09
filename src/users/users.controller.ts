import { Body, Controller, Delete, Get, NotFoundException, Param, Patch, Post, UnprocessableEntityException } from '@nestjs/common';
import { isNumber } from '@nestjs/common/internal';
import { CreateUserDto, UpdateUserDto } from './user.dto.js';
import { UsersService } from './users.service.js';



@Controller('users')
export class UsersController {

  constructor(private userService: UsersService) {}

  @Get() // GET /users
  getUsers() {
    return this.userService.findAll();
  }

  @Get(':id') // GET /users/:id
  findUser(@Param('id') id: string) {
    return this.userService.findOne(parseInt(id));
  }

  @Post()
  createUser(@Body() body: CreateUserDto) {
    this.userService.existsEmail(body.email);
    return this.userService.create(body);
  }

  @Patch(':id')
  updateUser(@Param('id') id: string, @Body() body: UpdateUserDto) {
    const idInt = parseInt(id);
    if (body?.email) {
      this.userService.existsEmail(body.email, idInt);
    }

    this.userService.update(idInt, body);
    return { message: 'User updated' };
  }

  @Delete(':id')
  deleteUser(@Param('id') id: string) {
    this.userService.delete(parseInt(id));
    return { message: 'User deleted' };
  }
}
