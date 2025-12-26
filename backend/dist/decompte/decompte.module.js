"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DecompteModule = void 0;
const common_1 = require("@nestjs/common");
const decompte_service_1 = require("./decompte.service");
const decompte_controller_1 = require("./decompte.controller");
const typeorm_1 = require("@nestjs/typeorm");
const decompte_entity_1 = require("./decompte.entity");
let DecompteModule = class DecompteModule {
};
exports.DecompteModule = DecompteModule;
exports.DecompteModule = DecompteModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([decompte_entity_1.Decompte])],
        providers: [decompte_service_1.DecompteService],
        controllers: [decompte_controller_1.DecompteController],
    })
], DecompteModule);
//# sourceMappingURL=decompte.module.js.map