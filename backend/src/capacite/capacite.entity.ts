import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Capacite {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  et: number;

  @Column()
  ed: number;

  @Column()
  ep: number;
}
