import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Enseignant } from 'src/enseignant/enseignant.entity';
import { Etudiant } from 'src/etudiant/etudiant.entity';
import { Vhoraire } from 'src/vhoraire/vhoraire.entity';

@Entity()
export class Matiere {
  @PrimaryGeneratedColumn()
  idMatiere: number;

  @Column()
  nomMatiere: string;

  @Column()
  uniteEnseignement: string;

  @Column()
  semestre: string;

  @ManyToOne(() => Vhoraire)
  @JoinColumn({ name: 'idhoraire' })
  idhoraire: Vhoraire;

  @ManyToOne(() => Enseignant)
  @JoinColumn({ name: 'idprof' })
  idprof: Enseignant;

  @ManyToOne(() => Etudiant)
  @JoinColumn({ name: 'idetudiant' })
  idetudiant: Etudiant;
}
