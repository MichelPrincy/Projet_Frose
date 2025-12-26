import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Vhoraire } from './vhoraire.entity';
import { Repository } from 'typeorm';

@Injectable()
export class VhoraireService {
  constructor(
    @InjectRepository(Vhoraire)
    private readonly repo: Repository<Vhoraire>,
  ) {}

  // CREATE
  async create(data: any) {
    const vhoraire = this.repo.create(data);
    return await this.repo.save(vhoraire);
  }

  // GET ALL
  async findAll() {
    return await this.repo.find();
  }

  // GET ONE
  async findOne(id: number) {
    const vhoraire = await this.repo.findOne({ where: { idhoraire: id } });

    if (!vhoraire) throw new NotFoundException('Vhoraire introuvable');

    return vhoraire;
  }

  // UPDATE
  async update(id: number, data: any) {
    const vhoraire = await this.findOne(id);
    Object.assign(vhoraire, data);
    return await this.repo.save(vhoraire);
  }

  // DELETE
  async remove(id: number) {
    const vhoraire = await this.findOne(id);
    return await this.repo.remove(vhoraire);
  }
}
