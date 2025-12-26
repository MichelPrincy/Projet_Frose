import { EtudiantService } from './etudiant.service';
export declare class EtudiantController {
    private readonly service;
    constructor(service: EtudiantService);
    create(body: any): Promise<import("./etudiant.entity").Etudiant[]>;
    findAll(): Promise<import("./etudiant.entity").Etudiant[]>;
    findOne(id: number): Promise<import("./etudiant.entity").Etudiant>;
    update(id: number, body: any): Promise<import("./etudiant.entity").Etudiant>;
    remove(id: number): Promise<import("./etudiant.entity").Etudiant>;
}
