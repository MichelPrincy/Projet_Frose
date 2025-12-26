import { Test, TestingModule } from '@nestjs/testing';
import { CapaciteService } from './capacite.service';

describe('CapaciteService', () => {
  let service: CapaciteService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CapaciteService],
    }).compile();

    service = module.get<CapaciteService>(CapaciteService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
