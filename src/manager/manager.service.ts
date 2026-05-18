// ─────────────────────────────────────────────────────────────
// manager.service.ts
// Handles manager signup and profile retrieval.
// Product/Shop logic is in their own services.
// ─────────────────────────────────────────────────────────────
import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { Manager } from './manager.entity';
import { CreateManagerDto } from './dto/create-manager.dto';

@Injectable()
export class ManagerService {
  constructor(
    @InjectRepository(Manager)
    private managerRepo: Repository<Manager>,
  ) {}

  // Public signup — anyone can create a manager account
  async signup(dto: CreateManagerDto) {
    const existing = await this.managerRepo.findOne({
      where: { email: dto.email },
    });
    if (existing) throw new ConflictException('Email already registered');

    const hashed = await bcrypt.hash(dto.password, 10);
    const manager = this.managerRepo.create({ ...dto, password: hashed });
    await this.managerRepo.save(manager);

    return { message: 'Manager account created. You can now login.' };
  }

  // Get own profile (uses id from JWT)
  async getProfile(managerId: number) {
    const manager = await this.managerRepo.findOne({
      where: { id: managerId },
      relations: ['shop'],
    });
    if (!manager) throw new NotFoundException('Manager not found');

    // Never return the password
    const { password, ...profile } = manager;
    return profile;
  }
}
