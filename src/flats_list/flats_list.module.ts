import { Module } from '@nestjs/common';
import { FlatsListController } from './flats_list.controller';

@Module({
  controllers: [FlatsListController]
})
export class FlatsListModule {}
