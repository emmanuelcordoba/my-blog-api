import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service.js';
import { UsersService } from './users/users.service.js';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private usersService: UsersService,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('my-test')
  myTest() {
    return this.usersService.findAll();
  }
}
