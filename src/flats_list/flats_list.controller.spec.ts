import { Test, TestingModule } from '@nestjs/testing';
import { FlatsListController } from './flats_list.controller';

describe('FlatsListController', () => {
  let controller: FlatsListController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FlatsListController],
    }).compile();

    controller = module.get<FlatsListController>(FlatsListController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
