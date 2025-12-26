import { Repository } from 'typeorm';
import { Montant } from './montant.entity';
export declare class MontantService {
    private readonly repo;
    constructor(repo: Repository<Montant>);
    create(data: any): Promise<Montant[]>;
    findAll(): Promise<Montant[]>;
    findOne(id: number): Promise<Montant>;
    update(id: number, data: any): Promise<Montant>;
    remove(id: number): Promise<Montant>;
}
