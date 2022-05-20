import { Test, TestingModule } from '@nestjs/testing';
import { FirstFlatController } from './first_flat.controller';

describe('FirstFlatController', () => {
  let controller: FirstFlatController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FirstFlatController],
    }).compile();

    controller = module.get<FirstFlatController>(FirstFlatController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
