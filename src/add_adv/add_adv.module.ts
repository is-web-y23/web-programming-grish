import { Module } from '@nestjs/common';
import { AddAdvController } from './add_adv.controller';

@Module({
  controllers: [AddAdvController]
})
export class AddAdvModule {}
