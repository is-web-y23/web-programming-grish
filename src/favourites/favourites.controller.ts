import { Controller, Get, Render } from '@nestjs/common';

@Controller('favourites')
export class FavouritesController {
  @Get()
  @Render('favourites')
  getFavourite() {
    return;
  }
}
