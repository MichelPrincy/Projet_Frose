import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { MatiereService } from './matiere.service';
import { MatiereController } from './matiere.controller';
import { Matiere } from './matiere.entity';
import { Vhoraire } from 'src/vhoraire/vhoraire.entity';
import { Enseignant } from 'src/enseignant/enseignant.entity';
import { Etudiant } from 'src/etudiant/etudiant.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Matiere,
      Vhoraire, // ✅ OBLIGATOIRE
      Enseignant, // ✅ OBLIGATOIRE
      Etudiant, // ✅ OBLIGATOIRE
    ]),
  ],
  controllers: [MatiereController],
  providers: [MatiereService],
})
export class MatiereModule {}
