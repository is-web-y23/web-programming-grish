import { Controller, Get, Render } from '@nestjs/common';

@Controller('flats_list')
export class FlatsListController {
  @Get()
  @Render('flats_list')
  getFlatsList() {
    return;
  }
}
