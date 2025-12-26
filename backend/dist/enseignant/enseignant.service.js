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
exports.EnseignantService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const enseignant_entity_1 = require("./enseignant.entity");
let EnseignantService = class EnseignantService {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    async create(data) {
        const enseignant = this.repo.create(data);
        return await this.repo.save(enseignant);
    }
    async findAll() {
        return await this.repo.find();
    }
    async findOne(id) {
        const enseignant = await this.repo.findOne({ where: { idprof: id } });
        if (!enseignant) {
            throw new common_1.NotFoundException('Enseignant introuvable');
        }
        return enseignant;
    }
    async update(id, data) {
        const enseignant = await this.findOne(id);
        Object.assign(enseignant, data);
        return await this.repo.save(enseignant);
    }
    async remove(id) {
        const enseignant = await this.findOne(id);
        return await this.repo.remove(enseignant);
    }
};
exports.EnseignantService = EnseignantService;
exports.EnseignantService = EnseignantService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(enseignant_entity_1.Enseignant)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], EnseignantService);
//# sourceMappingURL=enseignant.service.js.map