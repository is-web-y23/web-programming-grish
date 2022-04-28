import { Controller, Get, Render } from '@nestjs/common';

@Controller('mortgage_find')
export class MortgageFindController {
  @Get()
  @Render('mortgage_find')
  getFavourite() {
    return;
  }
}
