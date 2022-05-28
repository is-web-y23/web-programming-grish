import {
  Controller,
  Get,
  NotImplementedException,
  Post,
  Render,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiCookieAuth,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { AuthGuard } from '../auth/auth.guard';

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
