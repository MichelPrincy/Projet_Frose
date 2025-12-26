import { Test, TestingModule } from '@nestjs/testing';
import { VhoraireController } from './vhoraire.controller';

describe('VhoraireController', () => {
  let controller: VhoraireController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [VhoraireController],
    }).compile();

    controller = module.get<VhoraireController>(VhoraireController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
