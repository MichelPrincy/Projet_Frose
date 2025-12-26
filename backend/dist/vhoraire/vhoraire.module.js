"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VhoraireModule = void 0;
const common_1 = require("@nestjs/common");
const vhoraire_service_1 = require("./vhoraire.service");
const vhoraire_controller_1 = require("./vhoraire.controller");
const typeorm_1 = require("@nestjs/typeorm");
const vhoraire_entity_1 = require("./vhoraire.entity");
let VhoraireModule = class VhoraireModule {
};
exports.VhoraireModule = VhoraireModule;
exports.VhoraireModule = VhoraireModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([vhoraire_entity_1.Vhoraire])],
        providers: [vhoraire_service_1.VhoraireService],
        controllers: [vhoraire_controller_1.VhoraireController],
    })
], VhoraireModule);
//# sourceMappingURL=vhoraire.module.js.map