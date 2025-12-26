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
exports.VhoraireService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const vhoraire_entity_1 = require("./vhoraire.entity");
const typeorm_2 = require("typeorm");
let VhoraireService = class VhoraireService {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    async create(data) {
        const vhoraire = this.repo.create(data);
        return await this.repo.save(vhoraire);
    }
    async findAll() {
        return await this.repo.find();
    }
    async findOne(id) {
        const vhoraire = await this.repo.findOne({ where: { idhoraire: id } });
        if (!vhoraire)
            throw new common_1.NotFoundException('Vhoraire introuvable');
        return vhoraire;
    }
    async update(id, data) {
        const vhoraire = await this.findOne(id);
        Object.assign(vhoraire, data);
        return await this.repo.save(vhoraire);
    }
    async remove(id) {
        const vhoraire = await this.findOne(id);
        return await this.repo.remove(vhoraire);
    }
};
exports.VhoraireService = VhoraireService;
exports.VhoraireService = VhoraireService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(vhoraire_entity_1.Vhoraire)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], VhoraireService);
//# sourceMappingURL=vhoraire.service.js.map