import { Test, TestingModule } from '@nestjs/testing';
import { MontantController } from './montant.controller';

describe('MontantController', () => {
  let controller: MontantController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MontantController],
    }).compile();

    controller = module.get<MontantController>(MontantController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
