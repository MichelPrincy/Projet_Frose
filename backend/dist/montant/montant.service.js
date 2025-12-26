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
exports.MontantService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const montant_entity_1 = require("./montant.entity");
let MontantService = class MontantService {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    async create(data) {
        const montant = this.repo.create(data);
        return await this.repo.save(montant);
    }
    async findAll() {
        return await this.repo.find();
    }
    async findOne(id) {
        const montant = await this.repo.findOne({ where: { idtarif: id } });
        if (!montant)
            throw new common_1.NotFoundException('Montant introuvable');
        return montant;
    }
    async update(id, data) {
        const montant = await this.findOne(id);
        Object.assign(montant, data);
        return await this.repo.save(montant);
    }
    async remove(id) {
        const montant = await this.findOne(id);
        return await this.repo.remove(montant);
    }
};
exports.MontantService = MontantService;
exports.MontantService = MontantService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(montant_entity_1.Montant)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], MontantService);
//# sourceMappingURL=montant.service.js.map