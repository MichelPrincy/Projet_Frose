import { Enseignant } from 'src/enseignant/enseignant.entity';
import { Matiere } from 'src/matiere/matiere.entity';
import { Montant } from 'src/montant/montant.entity';
export declare class Decompte {
    iddecompte: number;
    idprof: Enseignant;
    idMatiere: Matiere;
    idtarif: Montant;
}
