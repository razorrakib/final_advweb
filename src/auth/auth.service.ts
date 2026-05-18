// ─────────────────────────────────────────────────────────────
// auth.service.ts
// Handles login for Admin and Manager.
// Verifies bcrypt password, returns a signed JWT on success.
// ─────────────────────────────────────────────────────────────
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { Admin } from '../admin/admin.entity';
import { Manager } from '../manager/manager.entity';
import { LoginDto } from './dto/login.dto';
import { Role } from '../common/enums/role.enum';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Admin)
    private adminRepo: Repository<Admin>,

    @InjectRepository(Manager)
    private managerRepo: Repository<Manager>,

    private jwtService: JwtService,
  ) {}

  async adminLogin(dto: LoginDto) {
    const admin = await this.adminRepo.findOne({ where: { email: dto.email } });
    if (!admin) throw new UnauthorizedException('Invalid email or password');

    const isMatch = await bcrypt.compare(dto.password, admin.password);
    if (!isMatch) throw new UnauthorizedException('Invalid email or password');

    const token = this.jwtService.sign({
      sub: admin.id,
      email: admin.email,
      role: Role.ADMIN,
    });

    return { access_token: token, role: Role.ADMIN, name: admin.name };
  }

  async managerLogin(dto: LoginDto) {
    const manager = await this.managerRepo.findOne({
      where: { email: dto.email },
      relations: ['shop'], // load their shop so frontend knows if shop exists
    });
    if (!manager) throw new UnauthorizedException('Invalid email or password');

    const isMatch = await bcrypt.compare(dto.password, manager.password);
    if (!isMatch) throw new UnauthorizedException('Invalid email or password');

    const token = this.jwtService.sign({
      sub: manager.id,
      email: manager.email,
      role: Role.MANAGER,
    });

    return {
      access_token: token,
      role: Role.MANAGER,
      name: manager.name,
      hasShop: !!manager.shop,
    };
  }
}
