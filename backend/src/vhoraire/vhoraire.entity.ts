import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Vhoraire {
  @PrimaryGeneratedColumn()
  idhoraire: number;

  @Column()
  uniteEnseignement: string;

  @Column()
  nomMatiere: string;

  @Column()
  semestre: string;

  @Column()
  et: number;

  @Column()
  ed: number;

  @Column()
  ep: number;
}
