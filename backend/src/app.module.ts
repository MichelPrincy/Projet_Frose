import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { EnseignantModule } from './enseignant/enseignant.module';
import { EtudiantModule } from './etudiant/etudiant.module';
import { CapaciteModule } from './capacite/capacite.module';
import { MatiereModule } from './matiere/matiere.module';
import { VhoraireModule } from './vhoraire/vhoraire.module';
import { MontantModule } from './montant/montant.module';
import { DecompteModule } from './decompte/decompte.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres', // à modifier selon ton PC
      password: '3321', // idem
      database: 'eni',
      autoLoadEntities: true,
      synchronize: true, // ⚠️ vrai seulement en phase dev
    }),
    UsersModule,
    EnseignantModule,
    EtudiantModule,
    CapaciteModule,
    MatiereModule,
    VhoraireModule,
    MontantModule,
    DecompteModule,
  ],
})
export class AppModule {}
