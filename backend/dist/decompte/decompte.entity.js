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
exports.Decompte = void 0;
const typeorm_1 = require("typeorm");
const enseignant_entity_1 = require("../enseignant/enseignant.entity");
const matiere_entity_1 = require("../matiere/matiere.entity");
const montant_entity_1 = require("../montant/montant.entity");
let Decompte = class Decompte {
    iddecompte;
    idprof;
    idMatiere;
    idtarif;
};
exports.Decompte = Decompte;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Decompte.prototype, "iddecompte", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => enseignant_entity_1.Enseignant),
    (0, typeorm_1.JoinColumn)({ name: 'idprof' }),
    __metadata("design:type", enseignant_entity_1.Enseignant)
], Decompte.prototype, "idprof", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => matiere_entity_1.Matiere),
    (0, typeorm_1.JoinColumn)({ name: 'idMatiere' }),
    __metadata("design:type", matiere_entity_1.Matiere)
], Decompte.prototype, "idMatiere", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => montant_entity_1.Montant),
    (0, typeorm_1.JoinColumn)({ name: 'idtarif' }),
    __metadata("design:type", montant_entity_1.Montant)
], Decompte.prototype, "idtarif", void 0);
exports.Decompte = Decompte = __decorate([
    (0, typeorm_1.Entity)()
], Decompte);
//# sourceMappingURL=decompte.entity.js.map