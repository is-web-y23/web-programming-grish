import { Controller, Get, Render } from '@nestjs/common';

@Controller('log_page')
export class LogPageController {
  @Get('/g')
  @Render('log_page')
  getFavourite() {
    return;
  }
}
