export declare class CreateMatiereDto {
    nomMatiere: string;
    uniteEnseignement: string;
    semestre: string;
    idprof: number;
    idetudiant: number;
    baseET: number;
    baseED: number;
    baseEP: number;
}
export declare class UpdateMatiereDto extends CreateMatiereDto {
}
