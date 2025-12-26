import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Enseignant } from './enseignant.entity';

@Injectable()
export class EnseignantService {
  constructor(
    @InjectRepository(Enseignant)
    private readonly repo: Repository<Enseignant>,
  ) {}

  // CREATE
  async create(data: any) {
    const enseignant = this.repo.create(data);
    return await this.repo.save(enseignant);
  }

  // READ - GET ALL
  async findAll() {
    return await this.repo.find();
  }

  // READ - GET BY ID
  async findOne(id: number) {
    const enseignant = await this.repo.findOne({ where: { idprof: id } });

    if (!enseignant) {
      throw new NotFoundException('Enseignant introuvable');
    }
    return enseignant;
  }

  // UPDATE
  async update(id: number, data: any) {
    const enseignant = await this.findOne(id);

    Object.assign(enseignant, data);

    return await this.repo.save(enseignant);
  }

  // DELETE
  async remove(id: number) {
    const enseignant = await this.findOne(id);

    return await this.repo.remove(enseignant);
  }
}
