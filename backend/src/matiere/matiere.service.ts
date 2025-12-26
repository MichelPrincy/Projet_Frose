import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Matiere } from './matiere.entity';
import { Vhoraire } from 'src/vhoraire/vhoraire.entity'; // Ajustez le chemin
import { Enseignant } from 'src/enseignant/enseignant.entity'; // Ajustez le chemin
import { Etudiant } from 'src/etudiant/etudiant.entity'; // Ajustez le chemin
import { CreateMatiereDto, UpdateMatiereDto } from './dto/create-matiere.dto';

@Injectable()
export class MatiereService {
  constructor(
    @InjectRepository(Matiere)
    private matiereRepo: Repository<Matiere>,
    @InjectRepository(Vhoraire)
    private vhoraireRepo: Repository<Vhoraire>,
    @InjectRepository(Enseignant)
    private profRepo: Repository<Enseignant>,
    @InjectRepository(Etudiant)
    private etudiantRepo: Repository<Etudiant>,
  ) {}

  // --- CREATE ---
  async create(dto: CreateMatiereDto) {
    // 1. Créer et sauvegarder le Volume Horaire d'abord
    const vhoraire = new Vhoraire();
    vhoraire.et = dto.baseET;
    vhoraire.ed = dto.baseED;
    vhoraire.ep = dto.baseEP;
    // Remplissage des champs redondants dans Vhoraire (selon votre structure)
    vhoraire.nomMatiere = dto.nomMatiere;
    vhoraire.uniteEnseignement = dto.uniteEnseignement;
    vhoraire.semestre = dto.semestre;

    const savedHoraire = await this.vhoraireRepo.save(vhoraire);

    // 2. Récupérer les entités liées (Prof & Etudiant)
    const prof = await this.profRepo.findOneBy({ idprof: dto.idprof });
    const etudiant = await this.etudiantRepo.findOneBy({
      idetudiant: dto.idetudiant,
    });

    if (!prof || !etudiant) {
      throw new NotFoundException('Professeur ou Étudiant introuvable');
    }

    // 3. Créer la matière
    const matiere = this.matiereRepo.create({
      nomMatiere: dto.nomMatiere,
      uniteEnseignement: dto.uniteEnseignement,
      semestre: dto.semestre,
      idhoraire: savedHoraire, // Lien vers le vhoraire créé
      idprof: prof, // Lien vers le prof
      idetudiant: etudiant, // Lien vers l'étudiant
    });

    return await this.matiereRepo.save(matiere);
  }

  // --- FIND ALL (Très important pour le tableau React) ---
  async findAll() {
    return await this.matiereRepo.find({
      relations: ['idprof', 'idetudiant', 'idhoraire'], // ✅ Charge toutes les données imbriquées
      order: {
        idMatiere: 'DESC',
      },
    });
  }

  // --- FIND ONE ---
  async findOne(id: number) {
    const matiere = await this.matiereRepo.findOne({
      where: { idMatiere: id },
      relations: ['idprof', 'idetudiant', 'idhoraire'],
    });
    if (!matiere) throw new NotFoundException(`Matière #${id} introuvable`);
    return matiere;
  }

  // --- UPDATE ---
  async update(id: number, dto: UpdateMatiereDto) {
    const matiere = await this.findOne(id); // Récupère la matière AVEC ses relations

    // 1. Mise à jour des infos de base Matière
    matiere.nomMatiere = dto.nomMatiere;
    matiere.uniteEnseignement = dto.uniteEnseignement;
    matiere.semestre = dto.semestre;

    // 2. Mise à jour des relations Prof/Etudiant si changées
    if (dto.idprof) {
      const prof = await this.profRepo.findOneBy({ idprof: dto.idprof });
      if (prof) matiere.idprof = prof;
    }
    if (dto.idetudiant) {
      const etudiant = await this.etudiantRepo.findOneBy({
        idetudiant: dto.idetudiant,
      });
      if (etudiant) matiere.idetudiant = etudiant;
    }

    // 3. Mise à jour du Vhoraire lié
    if (matiere.idhoraire) {
      matiere.idhoraire.et = dto.baseET;
      matiere.idhoraire.ed = dto.baseED;
      matiere.idhoraire.ep = dto.baseEP;
      // Mise à jour des champs redondants
      matiere.idhoraire.nomMatiere = dto.nomMatiere;
      matiere.idhoraire.uniteEnseignement = dto.uniteEnseignement;
      matiere.idhoraire.semestre = dto.semestre;

      await this.vhoraireRepo.save(matiere.idhoraire);
    }

    return await this.matiereRepo.save(matiere);
  }

  // --- REMOVE ---
  async remove(id: number) {
    const matiere = await this.findOne(id);
    // Optionnel : Supprimer aussi le Vhoraire lié pour ne pas laisser de déchets dans la DB
    const idHoraireToDelete = matiere.idhoraire.idhoraire;

    await this.matiereRepo.remove(matiere);
    if (idHoraireToDelete) {
      await this.vhoraireRepo.delete(idHoraireToDelete);
    }
    return { deleted: true };
  }
}
