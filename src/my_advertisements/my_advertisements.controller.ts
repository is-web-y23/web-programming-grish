import { Controller, Get, Render } from '@nestjs/common';

@Controller('my_advertisements')
export class MyAdvertisementsController {
  @Get()
  @Render('my_advertisements')
  getAdvertisements() {
    return;
  }
}
