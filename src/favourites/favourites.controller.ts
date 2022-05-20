import {
  Controller,
  Get,
  NotImplementedException,
  Post,
  Render,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';

@ApiTags('favourites')
@Controller('favourites')
export class FavouritesController {
  @ApiOperation({ summary: 'get add favourites page' })
  @ApiOkResponse({ description: 'HTML text' })
  @ApiUnauthorizedResponse({ description: 'user is unauthorized' })
  @Get()
  @Render('favourites')
  getFavourite() {
    return;
  }

  @Post()
  @ApiOperation({ summary: 'show favourites' })
  @ApiOkResponse({ description: 'favourites are shown' })
  @ApiBadRequestResponse({ description: 'Wrong credentials' })
  postAdvertisements() {
    throw new NotImplementedException();
  }
}
