/*
Summary:
- Handles authentication for Admin + Manager
- Uses bcrypt to compare password hashes
- Issues JWT tokens with role + userId (+ shopId for manager)
*/
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { Admin } from '../entities/admin.entity';
import { Manager } from '../entities/manager.entity';
import { RegisterAdminDto } from './dto/register-admin.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Admin) private adminRepo: Repository<Admin>,
    @InjectRepository(Manager) private managerRepo: Repository<Manager>,
    private jwt: JwtService,
  ) {}

  async registerFirstAdmin(dto: RegisterAdminDto) {
    const exists = await this.adminRepo.findOne({
      where: { email: dto.email },
    });
    if (exists) throw new UnauthorizedException('Email already exists');

    const salt = await bcrypt.genSalt();
    const hashed = await bcrypt.hash(dto.password, salt);

    const admin = this.adminRepo.create({ ...dto, password: hashed });
    await this.adminRepo.save(admin);

    return { id: admin.id, email: admin.email };
  }

  async adminLogin(email: string, password: string) {
    const admin = await this.adminRepo.findOne({ where: { email } });
    if (!admin) throw new UnauthorizedException('Invalid credentials');

    const ok = await bcrypt.compare(password, admin.password);
    if (!ok) throw new UnauthorizedException('Invalid credentials');

    const token = await this.jwt.signAsync({
      sub: admin.id,
      role: 'admin',
      email: admin.email,
    });

    return { access_token: token };
  }

  async managerLogin(email: string, password: string) {
    const manager = await this.managerRepo.findOne({
      where: { email },
      relations: ['shop'],
    });
    if (!manager) throw new UnauthorizedException('Invalid credentials');

    const ok = await bcrypt.compare(password, manager.password);
    if (!ok) throw new UnauthorizedException('Invalid credentials');

    const token = await this.jwt.signAsync({
      sub: manager.id,
      role: 'manager',
      email: manager.email,
      shopId: manager.shop?.id,
    });

    return { access_token: token };
  }
}
