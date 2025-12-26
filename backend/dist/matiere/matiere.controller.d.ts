import { MatiereService } from './matiere.service';
import { CreateMatiereDto, UpdateMatiereDto } from './dto/create-matiere.dto';
export declare class MatiereController {
    private readonly service;
    constructor(service: MatiereService);
    create(createMatiereDto: CreateMatiereDto): Promise<import("./matiere.entity").Matiere>;
    findAll(): Promise<import("./matiere.entity").Matiere[]>;
    findOne(id: number): Promise<import("./matiere.entity").Matiere>;
    update(id: number, updateMatiereDto: UpdateMatiereDto): Promise<import("./matiere.entity").Matiere>;
    remove(id: number): Promise<{
        deleted: boolean;
    }>;
}
