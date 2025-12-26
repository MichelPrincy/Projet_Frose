import { CapaciteService } from './capacite.service';
export declare class CapaciteController {
    private readonly service;
    constructor(service: CapaciteService);
    getAll(): Promise<import("./capacite.entity").Capacite[]>;
    getOne(id: number): Promise<import("./capacite.entity").Capacite>;
    update(id: number, body: any): Promise<import("./capacite.entity").Capacite>;
}
