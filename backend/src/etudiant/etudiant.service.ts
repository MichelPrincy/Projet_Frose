import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Etudiant } from './etudiant.entity';

@Injectable()
export class EtudiantService {
  constructor(
    @InjectRepository(Etudiant)
    private readonly repo: Repository<Etudiant>,
  ) {}

  // CREATE
  async create(data: any) {
    const student = this.repo.create(data);
    return await this.repo.save(student);
  }

  // GET ALL
  async findAll() {
    return await this.repo.find();
  }

  // GET ONE
  async findOne(id: number) {
    const student = await this.repo.findOne({ where: { idetudiant: id } });

    if (!student) throw new NotFoundException('Etudiant introuvable');

    return student;
  }

  // UPDATE
  async update(id: number, data: any) {
    const student = await this.findOne(id);
    Object.assign(student, data);
    return await this.repo.save(student);
  }

  // DELETE
  async remove(id: number) {
    const student = await this.findOne(id);
    return await this.repo.remove(student);
  }
}
