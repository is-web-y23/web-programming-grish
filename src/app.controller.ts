import { Controller, Get, Render } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('index')
@Controller()
export class AppController {
  @ApiOperation({ summary: 'get index page' })
  @ApiOkResponse({ description: 'HTML text' })
  @Get()
  @Render('index')
  root() {
    return { user: 'player' };
  }
}
