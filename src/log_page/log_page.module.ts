import { Module } from '@nestjs/common';
import { LogPageController } from './log_page.controller';

@Module({
  controllers: [LogPageController],
})
export class LogPageModule {}
