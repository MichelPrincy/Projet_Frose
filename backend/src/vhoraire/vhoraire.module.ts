import { Module } from '@nestjs/common';
import { VhoraireService } from './vhoraire.service';
import { VhoraireController } from './vhoraire.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Vhoraire } from './vhoraire.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Vhoraire])],
  providers: [VhoraireService],
  controllers: [VhoraireController],
})
export class VhoraireModule {}
