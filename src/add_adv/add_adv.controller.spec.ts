import { Test, TestingModule } from '@nestjs/testing';
import { AddAdvController } from './add_adv.controller';

describe('AddAdvController', () => {
  let controller: AddAdvController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AddAdvController],
    }).compile();

    controller = module.get<AddAdvController>(AddAdvController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
