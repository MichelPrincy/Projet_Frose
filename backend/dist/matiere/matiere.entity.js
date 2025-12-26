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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Matiere = void 0;
const typeorm_1 = require("typeorm");
const enseignant_entity_1 = require("../enseignant/enseignant.entity");
const etudiant_entity_1 = require("../etudiant/etudiant.entity");
const vhoraire_entity_1 = require("../vhoraire/vhoraire.entity");
let Matiere = class Matiere {
    idMatiere;
    nomMatiere;
    uniteEnseignement;
    semestre;
    idhoraire;
    idprof;
    idetudiant;
};
exports.Matiere = Matiere;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Matiere.prototype, "idMatiere", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Matiere.prototype, "nomMatiere", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Matiere.prototype, "uniteEnseignement", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Matiere.prototype, "semestre", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => vhoraire_entity_1.Vhoraire),
    (0, typeorm_1.JoinColumn)({ name: 'idhoraire' }),
    __metadata("design:type", vhoraire_entity_1.Vhoraire)
], Matiere.prototype, "idhoraire", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => enseignant_entity_1.Enseignant),
    (0, typeorm_1.JoinColumn)({ name: 'idprof' }),
    __metadata("design:type", enseignant_entity_1.Enseignant)
], Matiere.prototype, "idprof", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => etudiant_entity_1.Etudiant),
    (0, typeorm_1.JoinColumn)({ name: 'idetudiant' }),
    __metadata("design:type", etudiant_entity_1.Etudiant)
], Matiere.prototype, "idetudiant", void 0);
exports.Matiere = Matiere = __decorate([
    (0, typeorm_1.Entity)()
], Matiere);
//# sourceMappingURL=matiere.entity.js.map