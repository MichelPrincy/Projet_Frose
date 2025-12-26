import { Module } from '@nestjs/common';
import { MontantService } from './montant.service';
import { MontantController } from './montant.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Montant } from './montant.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Montant])],
  providers: [MontantService],
  controllers: [MontantController],
})
export class MontantModule {}
