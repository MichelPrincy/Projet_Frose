import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Decompte } from './decompte.entity';

@Injectable()
export class DecompteService {
  constructor(
    @InjectRepository(Decompte)
    private readonly repo: Repository<Decompte>,
  ) {}

  // CREATE
  async create(payload: any) {
    const dec = this.repo.create(payload);
    return await this.repo.save(dec);
  }

  // GET ALL
  async findAll() {
    return await this.repo.find({
      relations: ['idprof', 'idMatiere', 'idtarif'],
    });
  }

  // GET ONE
  async findOne(id: number) {
    const dec = await this.repo.findOne({
      where: { iddecompte: id },
      relations: ['idprof', 'idMatiere', 'idtarif'],
    });

    if (!dec) throw new NotFoundException('Decompte introuvable');

    return dec;
  }

  // UPDATE
  async update(id: number, payload: any) {
    const dec = await this.findOne(id);
    Object.assign(dec, payload);
    return await this.repo.save(dec);
  }

  // DELETE
  async remove(id: number) {
    const dec = await this.findOne(id);
    return await this.repo.remove(dec);
  }
}
