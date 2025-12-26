import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Capacite } from './capacite.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CapaciteService {
  constructor(
    @InjectRepository(Capacite)
    private readonly repo: Repository<Capacite>,
  ) {}

  // GET ALL
  async findAll() {
    return await this.repo.find();
  }

  // GET BY ID
  async findOne(id: number) {
    const data = await this.repo.findOne({ where: { id } });

    if (!data) throw new NotFoundException('Capacité introuvable');

    return data;
  }

  // UPDATE ONLY
  async update(id: number, payload: any) {
    const data = await this.findOne(id);

    Object.assign(data, payload);

    return await this.repo.save(data);
  }
}
