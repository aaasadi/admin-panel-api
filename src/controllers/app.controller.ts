import { Controller, Get } from '@nestjs/common';
import { AppService } from 'services/app.service';
import { Public } from 'decorators/guard.decorator';

@Controller()
export class AppController {
  constructor(private appService: AppService) { }

  @Public()
  @Get()
  info() {
    return this.appService.getInfo();
  }
}
