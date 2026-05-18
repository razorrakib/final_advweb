// ─────────────────────────────────────────────────────────────
// shop.service.ts
// A manager can only create ONE shop.
// If they already have a shop, creation is blocked.
// ─────────────────────────────────────────────────────────────
import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Shop } from './shop.entity';
import { Manager } from '../manager/manager.entity';
import { CreateShopDto } from './dto/create-shop.dto';

@Injectable()
export class ShopService {
  constructor(
    @InjectRepository(Shop) private shopRepo: Repository<Shop>,
    @InjectRepository(Manager) private managerRepo: Repository<Manager>,
  ) {}

  // Create a shop — only allowed if manager has no shop yet
  async createShop(managerId: number, dto: CreateShopDto) {
    const manager = await this.managerRepo.findOne({
      where: { id: managerId },
    });
    if (!manager) throw new NotFoundException('Manager not found');

    // Check if a shop already exists for this manager
    const existing = await this.shopRepo.findOne({
      where: { manager: { id: managerId } },
    });
    if (existing) throw new ConflictException('You already have a shop');

    const shop = this.shopRepo.create({ name: dto.name, manager });
    await this.shopRepo.save(shop);

    return { message: 'Shop created successfully', shop };
  }

  // Get the manager's own shop
  async getMyShop(managerId: number) {
    const shop = await this.shopRepo.findOne({
      where: { manager: { id: managerId } },
      relations: ['products'],
    });
    if (!shop) throw new NotFoundException('You do not have a shop yet');
    return shop;
  }
}
