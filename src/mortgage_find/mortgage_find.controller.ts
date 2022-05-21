import { Controller, Get, Render } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('mortgage_find')
@Controller('mortgage_find')
export class MortgageFindController {
  @ApiOperation({ summary: 'get mortgage find page' })
  @ApiOkResponse({ description: 'HTML text' })
  @Get()
  @Render('mortgage_find')
  getMortgage() {
    return;
  }
}
