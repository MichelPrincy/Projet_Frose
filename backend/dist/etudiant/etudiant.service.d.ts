import { Repository } from 'typeorm';
import { Etudiant } from './etudiant.entity';
export declare class EtudiantService {
    private readonly repo;
    constructor(repo: Repository<Etudiant>);
    create(data: any): Promise<Etudiant[]>;
    findAll(): Promise<Etudiant[]>;
    findOne(id: number): Promise<Etudiant>;
    update(id: number, data: any): Promise<Etudiant>;
    remove(id: number): Promise<Etudiant>;
}
