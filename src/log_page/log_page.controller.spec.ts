import { Test, TestingModule } from '@nestjs/testing';
import { LogPageController } from './log_page.controller';

describe('LogPageController', () => {
  let controller: LogPageController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [LogPageController],
    }).compile();

    controller = module.get<LogPageController>(LogPageController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
