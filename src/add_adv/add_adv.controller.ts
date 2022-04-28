import { Controller, Get, Render } from '@nestjs/common';

@Controller('/add_adv')
export class AddAdvController {
  @Get()
  @Render('add_adv')
  getFavourite() {
    return;
  }
}
