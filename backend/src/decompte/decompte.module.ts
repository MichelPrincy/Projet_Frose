import { Module } from '@nestjs/common';
import { DecompteService } from './decompte.service';
import { DecompteController } from './decompte.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Decompte } from './decompte.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Decompte])],
  providers: [DecompteService],
  controllers: [DecompteController],
})
export class DecompteModule {}
