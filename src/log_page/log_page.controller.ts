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
} from '@nestjs/swagger';

@ApiTags('log_page')
@Controller('log_page')
export class LogPageController {
  @ApiOperation({ summary: 'get log page' })
  @ApiOkResponse({ description: 'HTML text' })
  @Get('/g')
  @Render('log_page')
  getLogPage() {
    return;
  }

  @Post()
  @ApiOperation({ summary: 'log page' })
  @ApiOkResponse({ description: 'user is logged' })
  @ApiBadRequestResponse({ description: 'Wrong credentials' })
  postAdvertisements() {
    throw new NotImplementedException();
  }
}
