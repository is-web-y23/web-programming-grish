import { Controller, Get, Render } from '@nestjs/common';

@Controller('display')
export class DisplayController {
  @Get()
  @Render('display')
  getFavourite() {
    return;
  }
}
