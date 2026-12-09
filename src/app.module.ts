import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './users/users.module.js';

@Module({
  imports: [ConfigModule.forRoot(), UsersModule],
})
export class AppModule {}
