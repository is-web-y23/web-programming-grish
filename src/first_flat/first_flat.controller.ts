import { Controller, Get, Render } from '@nestjs/common';

@Controller('first_flat')
export class FirstFlatController {
  @Get()
  @Render('first_flat')
  getFavourite() {
    return;
  }
}
