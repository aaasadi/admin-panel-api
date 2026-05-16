import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getInfo() {
    return { appName: "Auth", version: "0.0.1" };
  }
}
