import { DecompteService } from './decompte.service';
export declare class DecompteController {
    private readonly service;
    constructor(service: DecompteService);
    create(body: any): Promise<import("./decompte.entity").Decompte[]>;
    findAll(): Promise<import("./decompte.entity").Decompte[]>;
    findOne(id: number): Promise<import("./decompte.entity").Decompte>;
    update(id: number, body: any): Promise<import("./decompte.entity").Decompte>;
    remove(id: number): Promise<import("./decompte.entity").Decompte>;
}
