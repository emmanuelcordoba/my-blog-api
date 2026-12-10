import { Body, Controller, Delete, Get, NotFoundException, Param, ParseIntPipe, Patch, Post, UnprocessableEntityException } from '@nestjs/common';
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
  findUser(@Param('id', ParseIntPipe) id: number) {
    return this.userService.findOne(id);
  }

  @Post()
  createUser(@Body() body: CreateUserDto) {
    return this.userService.create(body);
  }

  @Patch(':id')
  updateUser(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateUserDto,
  ) {
    return this.userService.update(id, body);
  }

  @Delete(':id')
  deleteUser(@Param('id', ParseIntPipe) id: number) {
    this.userService.delete(id);
    return { message: 'User deleted' };
  }
}
