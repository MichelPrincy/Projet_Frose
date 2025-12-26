import { Test, TestingModule } from '@nestjs/testing';
import { MontantService } from './montant.service';

describe('MontantService', () => {
  let service: MontantService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MontantService],
    }).compile();

    service = module.get<MontantService>(MontantService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
