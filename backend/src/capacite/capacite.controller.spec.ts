import { Test, TestingModule } from '@nestjs/testing';
import { CapaciteController } from './capacite.controller';

describe('CapaciteController', () => {
  let controller: CapaciteController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CapaciteController],
    }).compile();

    controller = module.get<CapaciteController>(CapaciteController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
