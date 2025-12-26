import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Enseignant {
  @PrimaryGeneratedColumn()
  idprof: number;

  @Column()
  nomprof: string;

  @Column()
  prenomprof: string;

  @Column()
  statut: string; // "vacataire" | "permanent"

  @Column()
  grade: string;
}
