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
exports.UpdateMatiereDto = exports.CreateMatiereDto = void 0;
const class_validator_1 = require("class-validator");
class CreateMatiereDto {
    nomMatiere;
    uniteEnseignement;
    semestre;
    idprof;
    idetudiant;
    baseET;
    baseED;
    baseEP;
}
exports.CreateMatiereDto = CreateMatiereDto;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateMatiereDto.prototype, "nomMatiere", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateMatiereDto.prototype, "uniteEnseignement", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateMatiereDto.prototype, "semestre", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateMatiereDto.prototype, "idprof", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateMatiereDto.prototype, "idetudiant", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateMatiereDto.prototype, "baseET", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateMatiereDto.prototype, "baseED", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateMatiereDto.prototype, "baseEP", void 0);
class UpdateMatiereDto extends CreateMatiereDto {
}
exports.UpdateMatiereDto = UpdateMatiereDto;
//# sourceMappingURL=create-matiere.dto.js.map