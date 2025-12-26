import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Montant {
  @PrimaryGeneratedColumn()
  idtarif: number;

  @Column()
  grade: string;

  @Column('decimal', { precision: 10, scale: 2 })
  tarif: number;
}
