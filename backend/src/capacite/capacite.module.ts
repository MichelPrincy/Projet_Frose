import { Module } from '@nestjs/common';
import { CapaciteService } from './capacite.service';
import { CapaciteController } from './capacite.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Capacite } from './capacite.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Capacite])],
  providers: [CapaciteService],
  controllers: [CapaciteController],
})
export class CapaciteModule {}
