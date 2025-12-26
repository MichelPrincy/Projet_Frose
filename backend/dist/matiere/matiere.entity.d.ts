import { Enseignant } from 'src/enseignant/enseignant.entity';
import { Etudiant } from 'src/etudiant/etudiant.entity';
import { Vhoraire } from 'src/vhoraire/vhoraire.entity';
export declare class Matiere {
    idMatiere: number;
    nomMatiere: string;
    uniteEnseignement: string;
    semestre: string;
    idhoraire: Vhoraire;
    idprof: Enseignant;
    idetudiant: Etudiant;
}
