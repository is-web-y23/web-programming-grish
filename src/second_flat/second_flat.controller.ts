import { Controller, Get, Render } from '@nestjs/common';

@Controller('second_flat')
export class SecondFlatController {
  @Get()
  @Render('second_flat')
  getSecondFlat() {
    return;
  }
}
