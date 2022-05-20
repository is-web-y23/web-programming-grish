import { Module } from '@nestjs/common';
import { MyAdvertisementsController } from './my_advertisements.controller';

@Module({
  controllers: [MyAdvertisementsController]
})
export class MyAdvertisementsModule {}
