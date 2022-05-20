import {
  Controller,
  Delete,
  Get,
  NotImplementedException,
  Post,
  Put,
  Render,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';

@ApiTags('advertisements')
@Controller('advertisements')
export class AdvertisementsController {
  @ApiOperation({ summary: 'get add advertisement page' })
  @ApiOkResponse({ description: 'HTML text' })
  @Get()
  @Render('add_adv')
  getAddAdv() {
    return;
  }

  @ApiOperation({ summary: 'get my advertisements' })
  @ApiOkResponse({ description: 'HTML text' })
  @ApiUnauthorizedResponse({ description: 'user is unauthorized' })
  @Get('/my_advertisements')
  @Render('my_advertisements')
  getAdvertisements() {
    return;
  }

  @Put('/:id')
  @ApiOperation({ summary: 'update advertisement' })
  @ApiOkResponse({ description: 'Advertisement updated' })
  @ApiBadRequestResponse({ description: 'Wrong credentials' })
  updateAdvertisement() {
    throw new NotImplementedException();
  }

  @Delete('/:id')
  @ApiOperation({ summary: 'delete advertisement' })
  @ApiOkResponse({ description: 'Advertisement deleted' })
  @ApiBadRequestResponse({ description: 'Wrong credentials' })
  deleteAdvertisement() {
    throw new NotImplementedException();
  }

  @Post()
  @ApiOperation({ summary: 'post advertisement' })
  @ApiOkResponse({ description: 'Advertisement posted' })
  @ApiBadRequestResponse({ description: 'Wrong credentials' })
  postAdvertisements() {
    throw new NotImplementedException();
  }
}
