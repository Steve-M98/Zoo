import { Body, Controller, Get, Post, Req } from '@nestjs/common';
import { DogService } from './dog.service.js';
import type { Request } from 'express';

//localhost:3001/dog

@Controller('dog')
export class DogController {
  constructor(private readonly dogService: DogService) {}

  @Get()
  public getHello(): string {
    return this.dogService.getHello();
  }
  //localhost:3001/dog/greet
  @Get('greet/:id')
  public introduce(@Req() request: Request): string {
    console.log('Request => ', request.params);
    return this.dogService.introduce();
  }

  @Post('edit')
  public modifyDetail(@Body() body: any): string {
    console.log('body => ', body);
    return this.dogService.modifyDetail();
  }
}
