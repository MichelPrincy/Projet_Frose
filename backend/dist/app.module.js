"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const users_module_1 = require("./users/users.module");
const enseignant_module_1 = require("./enseignant/enseignant.module");
const etudiant_module_1 = require("./etudiant/etudiant.module");
const capacite_module_1 = require("./capacite/capacite.module");
const matiere_module_1 = require("./matiere/matiere.module");
const vhoraire_module_1 = require("./vhoraire/vhoraire.module");
const montant_module_1 = require("./montant/montant.module");
const decompte_module_1 = require("./decompte/decompte.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forRoot({
                type: 'postgres',
                host: 'localhost',
                port: 5432,
                username: 'postgres',
                password: '3321',
                database: 'eni',
                autoLoadEntities: true,
                synchronize: true,
            }),
            users_module_1.UsersModule,
            enseignant_module_1.EnseignantModule,
            etudiant_module_1.EtudiantModule,
            capacite_module_1.CapaciteModule,
            matiere_module_1.MatiereModule,
            vhoraire_module_1.VhoraireModule,
            montant_module_1.MontantModule,
            decompte_module_1.DecompteModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map