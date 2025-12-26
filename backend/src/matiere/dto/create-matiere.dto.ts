import { IsNumber, IsString, IsOptional } from 'class-validator';

export class CreateMatiereDto {
  @IsString()
  nomMatiere: string;

  @IsString()
  uniteEnseignement: string;

  @IsString()
  semestre: string;

  // On reçoit seulement les IDs depuis le Frontend
  @IsNumber()
  idprof: number;

  @IsNumber()
  idetudiant: number;

  // Ces données iront dans la table Vhoraire
  @IsNumber()
  baseET: number;

  @IsNumber()
  baseED: number;

  @IsNumber()
  baseEP: number;
}

export class UpdateMatiereDto extends CreateMatiereDto {}
