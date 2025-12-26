import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async login(email: string, password: string) {
    // 1. Vérifier si l'email existe
    const user = await this.userRepository.findOne({ where: { email } });

    if (!user) {
      throw new NotFoundException('Email not found');
    }

    // 2. Vérifier le password (simple pour le moment)
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      throw new BadRequestException('Invalid password');
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET as string,
      { expiresIn: '1d' },
    );

    // 3. Retourner l'utilisateur
    return {
      message: 'Login success',
      token: token,
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
      },
    };
  }

  async register(email: string, fullName: string, password: string) {
    // Vérifier si email existe
    const exist = await this.userRepository.findOne({ where: { email } });

    if (exist) {
      throw new BadRequestException('Email already used');
    }

    // Hasher le mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    // Enregistrer
    const user = this.userRepository.create({
      email,
      fullName,
      password: hashedPassword,
    });

    await this.userRepository.save(user);

    return {
      message: 'Registration success',
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
      },
    };
  }
}
