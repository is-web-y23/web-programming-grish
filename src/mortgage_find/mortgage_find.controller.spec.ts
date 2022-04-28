import { Test, TestingModule } from '@nestjs/testing';
import { MortgageFindController } from './mortgage_find.controller';

describe('MortgageFindController', () => {
  let controller: MortgageFindController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MortgageFindController],
    }).compile();

    controller = module.get<MortgageFindController>(MortgageFindController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
