import { Module } from '@nestjs/common';
import { MortgageFindController } from './mortgage_find.controller';

@Module({
  controllers: [MortgageFindController]
})
export class MortgageFindModule {}
