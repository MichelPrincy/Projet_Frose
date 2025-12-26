import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Etudiant {
  @PrimaryGeneratedColumn()
  idetudiant: number;

  @Column()
  anneeU: string; // Ex: 2024-2025

  @Column()
  lieu: string;

  @Column()
  mention: string;

  @Column()
  parcours: string;

  @Column()
  niveau: string;

  @Column()
  effectif: number;

  @Column()
  groupeET: string;

  @Column()
  groupeED: string;

  @Column()
  groupeEP: string;
}
