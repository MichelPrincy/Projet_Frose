"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MatiereService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const matiere_entity_1 = require("./matiere.entity");
const vhoraire_entity_1 = require("../vhoraire/vhoraire.entity");
const enseignant_entity_1 = require("../enseignant/enseignant.entity");
const etudiant_entity_1 = require("../etudiant/etudiant.entity");
let MatiereService = class MatiereService {
    matiereRepo;
    vhoraireRepo;
    profRepo;
    etudiantRepo;
    constructor(matiereRepo, vhoraireRepo, profRepo, etudiantRepo) {
        this.matiereRepo = matiereRepo;
        this.vhoraireRepo = vhoraireRepo;
        this.profRepo = profRepo;
        this.etudiantRepo = etudiantRepo;
    }
    async create(dto) {
        const vhoraire = new vhoraire_entity_1.Vhoraire();
        vhoraire.et = dto.baseET;
        vhoraire.ed = dto.baseED;
        vhoraire.ep = dto.baseEP;
        vhoraire.nomMatiere = dto.nomMatiere;
        vhoraire.uniteEnseignement = dto.uniteEnseignement;
        vhoraire.semestre = dto.semestre;
        const savedHoraire = await this.vhoraireRepo.save(vhoraire);
        const prof = await this.profRepo.findOneBy({ idprof: dto.idprof });
        const etudiant = await this.etudiantRepo.findOneBy({
            idetudiant: dto.idetudiant,
        });
        if (!prof || !etudiant) {
            throw new common_1.NotFoundException('Professeur ou Étudiant introuvable');
        }
        const matiere = this.matiereRepo.create({
            nomMatiere: dto.nomMatiere,
            uniteEnseignement: dto.uniteEnseignement,
            semestre: dto.semestre,
            idhoraire: savedHoraire,
            idprof: prof,
            idetudiant: etudiant,
        });
        return await this.matiereRepo.save(matiere);
    }
    async findAll() {
        return await this.matiereRepo.find({
            relations: ['idprof', 'idetudiant', 'idhoraire'],
            order: {
                idMatiere: 'DESC',
            },
        });
    }
    async findOne(id) {
        const matiere = await this.matiereRepo.findOne({
            where: { idMatiere: id },
            relations: ['idprof', 'idetudiant', 'idhoraire'],
        });
        if (!matiere)
            throw new common_1.NotFoundException(`Matière #${id} introuvable`);
        return matiere;
    }
    async update(id, dto) {
        const matiere = await this.findOne(id);
        matiere.nomMatiere = dto.nomMatiere;
        matiere.uniteEnseignement = dto.uniteEnseignement;
        matiere.semestre = dto.semestre;
        if (dto.idprof) {
            const prof = await this.profRepo.findOneBy({ idprof: dto.idprof });
            if (prof)
                matiere.idprof = prof;
        }
        if (dto.idetudiant) {
            const etudiant = await this.etudiantRepo.findOneBy({
                idetudiant: dto.idetudiant,
            });
            if (etudiant)
                matiere.idetudiant = etudiant;
        }
        if (matiere.idhoraire) {
            matiere.idhoraire.et = dto.baseET;
            matiere.idhoraire.ed = dto.baseED;
            matiere.idhoraire.ep = dto.baseEP;
            matiere.idhoraire.nomMatiere = dto.nomMatiere;
            matiere.idhoraire.uniteEnseignement = dto.uniteEnseignement;
            matiere.idhoraire.semestre = dto.semestre;
            await this.vhoraireRepo.save(matiere.idhoraire);
        }
        return await this.matiereRepo.save(matiere);
    }
    async remove(id) {
        const matiere = await this.findOne(id);
        const idHoraireToDelete = matiere.idhoraire.idhoraire;
        await this.matiereRepo.remove(matiere);
        if (idHoraireToDelete) {
            await this.vhoraireRepo.delete(idHoraireToDelete);
        }
        return { deleted: true };
    }
};
exports.MatiereService = MatiereService;
exports.MatiereService = MatiereService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(matiere_entity_1.Matiere)),
    __param(1, (0, typeorm_1.InjectRepository)(vhoraire_entity_1.Vhoraire)),
    __param(2, (0, typeorm_1.InjectRepository)(enseignant_entity_1.Enseignant)),
    __param(3, (0, typeorm_1.InjectRepository)(etudiant_entity_1.Etudiant)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], MatiereService);
//# sourceMappingURL=matiere.service.js.map