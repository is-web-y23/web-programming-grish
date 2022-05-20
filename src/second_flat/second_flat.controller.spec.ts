import { Test, TestingModule } from '@nestjs/testing';
import { SecondFlatController } from './second_flat.controller';

describe('SecondFlatController', () => {
  let controller: SecondFlatController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SecondFlatController],
    }).compile();

    controller = module.get<SecondFlatController>(SecondFlatController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
