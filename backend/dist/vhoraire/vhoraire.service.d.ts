import { Vhoraire } from './vhoraire.entity';
import { Repository } from 'typeorm';
export declare class VhoraireService {
    private readonly repo;
    constructor(repo: Repository<Vhoraire>);
    create(data: any): Promise<Vhoraire[]>;
    findAll(): Promise<Vhoraire[]>;
    findOne(id: number): Promise<Vhoraire>;
    update(id: number, data: any): Promise<Vhoraire>;
    remove(id: number): Promise<Vhoraire>;
}
