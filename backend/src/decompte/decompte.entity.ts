import { Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Enseignant } from 'src/enseignant/enseignant.entity';
import { Matiere } from 'src/matiere/matiere.entity';
import { Montant } from 'src/montant/montant.entity';

@Entity()
export class Decompte {
  @PrimaryGeneratedColumn()
  iddecompte: number;

  @ManyToOne(() => Enseignant)
  @JoinColumn({ name: 'idprof' })
  idprof: Enseignant;

  @ManyToOne(() => Matiere)
  @JoinColumn({ name: 'idMatiere' })
  idMatiere: Matiere;

  @ManyToOne(() => Montant)
  @JoinColumn({ name: 'idtarif' })
  idtarif: Montant;
}
