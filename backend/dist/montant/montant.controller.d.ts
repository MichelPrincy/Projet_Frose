import { MontantService } from './montant.service';
export declare class MontantController {
    private readonly service;
    constructor(service: MontantService);
    create(body: any): Promise<import("./montant.entity").Montant[]>;
    findAll(): Promise<import("./montant.entity").Montant[]>;
    findOne(id: number): Promise<import("./montant.entity").Montant>;
    update(id: number, body: any): Promise<import("./montant.entity").Montant>;
    remove(id: number): Promise<import("./montant.entity").Montant>;
}
