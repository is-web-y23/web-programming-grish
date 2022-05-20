import { Module } from '@nestjs/common';
import { FirstFlatController } from './first_flat.controller';

@Module({
  controllers: [FirstFlatController]
})
export class FirstFlatModule {}
