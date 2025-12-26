import { EnseignantService } from './enseignant.service';
export declare class EnseignantController {
    private readonly service;
    constructor(service: EnseignantService);
    create(body: any): Promise<import("./enseignant.entity").Enseignant[]>;
    findAll(): Promise<import("./enseignant.entity").Enseignant[]>;
    findOne(id: number): Promise<import("./enseignant.entity").Enseignant>;
    update(id: number, body: any): Promise<import("./enseignant.entity").Enseignant>;
    remove(id: number): Promise<import("./enseignant.entity").Enseignant>;
}
