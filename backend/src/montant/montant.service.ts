import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Montant } from './montant.entity';

@Injectable()
export class MontantService {
  constructor(
    @InjectRepository(Montant)
    private readonly repo: Repository<Montant>,
  ) {}

  // CREATE
  async create(data: any) {
    const montant = this.repo.create(data);
    return await this.repo.save(montant);
  }

  // READ ALL
  async findAll() {
    return await this.repo.find();
  }

  // READ ONE
  async findOne(id: number) {
    const montant = await this.repo.findOne({ where: { idtarif: id } });
    if (!montant) throw new NotFoundException('Montant introuvable');
    return montant;
  }

  // UPDATE
  async update(id: number, data: any) {
    const montant = await this.findOne(id);
    Object.assign(montant, data);
    return await this.repo.save(montant);
  }

  // DELETE
  async remove(id: number) {
    const montant = await this.findOne(id);
    return await this.repo.remove(montant);
  }
}
