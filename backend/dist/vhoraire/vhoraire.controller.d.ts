import { VhoraireService } from './vhoraire.service';
export declare class VhoraireController {
    private readonly service;
    constructor(service: VhoraireService);
    create(body: any): Promise<import("./vhoraire.entity").Vhoraire[]>;
    findAll(): Promise<import("./vhoraire.entity").Vhoraire[]>;
    findOne(id: number): Promise<import("./vhoraire.entity").Vhoraire>;
    update(id: number, body: any): Promise<import("./vhoraire.entity").Vhoraire>;
    remove(id: number): Promise<import("./vhoraire.entity").Vhoraire>;
}
