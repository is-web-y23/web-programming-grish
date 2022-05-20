import { Module } from '@nestjs/common';
import { SecondFlatController } from './second_flat.controller';

@Module({
  controllers: [SecondFlatController]
})
export class SecondFlatModule {}
