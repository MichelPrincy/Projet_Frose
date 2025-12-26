"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CapaciteModule = void 0;
const common_1 = require("@nestjs/common");
const capacite_service_1 = require("./capacite.service");
const capacite_controller_1 = require("./capacite.controller");
const typeorm_1 = require("@nestjs/typeorm");
const capacite_entity_1 = require("./capacite.entity");
let CapaciteModule = class CapaciteModule {
};
exports.CapaciteModule = CapaciteModule;
exports.CapaciteModule = CapaciteModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([capacite_entity_1.Capacite])],
        providers: [capacite_service_1.CapaciteService],
        controllers: [capacite_controller_1.CapaciteController],
    })
], CapaciteModule);
//# sourceMappingURL=capacite.module.js.map