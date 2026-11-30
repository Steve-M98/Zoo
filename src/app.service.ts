import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'HELLO MR.STEVE';
  }
  getDetail(): string {
    return "I'm MIT students";
  }
}
