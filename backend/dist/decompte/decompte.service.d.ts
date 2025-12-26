import { Repository } from 'typeorm';
import { Decompte } from './decompte.entity';
export declare class DecompteService {
    private readonly repo;
    constructor(repo: Repository<Decompte>);
    create(payload: any): Promise<Decompte[]>;
    findAll(): Promise<Decompte[]>;
    findOne(id: number): Promise<Decompte>;
    update(id: number, payload: any): Promise<Decompte>;
    remove(id: number): Promise<Decompte>;
}
