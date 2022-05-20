import { Controller, Get, Render } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('flats')
@Controller('flats')
export class FlatsController {
  @ApiOperation({ summary: 'get flats page' })
  @ApiOkResponse({ description: 'HTML text' })
  @Get()
  @Render('flats_list')
  getFlatsList() {
    return;
  }

  @ApiOperation({ summary: 'get flats page' })
  @ApiOkResponse({ description: 'HTML text' })
  @Get('/:id')
  @Render('first_flat')
  getFirstFlat() {
    return;
  }
}
