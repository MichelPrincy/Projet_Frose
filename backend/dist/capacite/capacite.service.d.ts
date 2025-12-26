import { Capacite } from './capacite.entity';
import { Repository } from 'typeorm';
export declare class CapaciteService {
    private readonly repo;
    constructor(repo: Repository<Capacite>);
    findAll(): Promise<Capacite[]>;
    findOne(id: number): Promise<Capacite>;
    update(id: number, payload: any): Promise<Capacite>;
}
