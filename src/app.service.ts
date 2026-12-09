import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Env } from './env.model.js';


@Injectable()
export class AppService {

  constructor(private readonly configServide: ConfigService<Env>){}

  getHello(): string {
    const message = this.configServide.get('WELLCOME_MESSAGE');
    return message;
  }
}
