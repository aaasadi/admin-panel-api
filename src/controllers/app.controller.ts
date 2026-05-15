import { Controller, Get } from '@nestjs/common';
import { AppService } from '../services/app.service';
import { Public } from 'decorators/guard.decorator';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  @Public()
  @Get()
  getHello() {
    return this.appService.sayHello();
  }
}
