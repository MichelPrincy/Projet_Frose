import { Test, TestingModule } from '@nestjs/testing';
import { VhoraireService } from './vhoraire.service';

describe('VhoraireService', () => {
  let service: VhoraireService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [VhoraireService],
    }).compile();

    service = module.get<VhoraireService>(VhoraireService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
