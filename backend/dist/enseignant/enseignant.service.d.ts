import { Repository } from 'typeorm';
import { Enseignant } from './enseignant.entity';
export declare class EnseignantService {
    private readonly repo;
    constructor(repo: Repository<Enseignant>);
    create(data: any): Promise<Enseignant[]>;
    findAll(): Promise<Enseignant[]>;
    findOne(id: number): Promise<Enseignant>;
    update(id: number, data: any): Promise<Enseignant>;
    remove(id: number): Promise<Enseignant>;
}
