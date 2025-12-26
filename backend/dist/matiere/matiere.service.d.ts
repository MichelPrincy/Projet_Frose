import { Repository } from 'typeorm';
import { Matiere } from './matiere.entity';
import { Vhoraire } from 'src/vhoraire/vhoraire.entity';
import { Enseignant } from 'src/enseignant/enseignant.entity';
import { Etudiant } from 'src/etudiant/etudiant.entity';
import { CreateMatiereDto, UpdateMatiereDto } from './dto/create-matiere.dto';
export declare class MatiereService {
    private matiereRepo;
    private vhoraireRepo;
    private profRepo;
    private etudiantRepo;
    constructor(matiereRepo: Repository<Matiere>, vhoraireRepo: Repository<Vhoraire>, profRepo: Repository<Enseignant>, etudiantRepo: Repository<Etudiant>);
    create(dto: CreateMatiereDto): Promise<Matiere>;
    findAll(): Promise<Matiere[]>;
    findOne(id: number): Promise<Matiere>;
    update(id: number, dto: UpdateMatiereDto): Promise<Matiere>;
    remove(id: number): Promise<{
        deleted: boolean;
    }>;
}
