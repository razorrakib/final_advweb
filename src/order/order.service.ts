// ─────────────────────────────────────────────────────────────
// order.service.ts
// Manager can view orders and analytics for their shop.
// Full order placement logic will go here when Customer is added.
// ─────────────────────────────────────────────────────────────
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Order } from './order.entity';
import { Shop } from '../shop/shop.entity';

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(Order) private orderRepo: Repository<Order>,
    @InjectRepository(Shop) private shopRepo: Repository<Shop>,
  ) {}

  // Manager: get all orders for their shop
  async getMyShopOrders(managerId: number) {
    const shop = await this.shopRepo.findOne({
      where: { manager: { id: managerId } },
    });
    if (!shop) throw new NotFoundException('No shop found for this manager');

    return this.orderRepo.find({ where: { shopId: shop.id } });
  }

  // Manager: total sales for their shop
  async getMyShopSales(managerId: number) {
    const shop = await this.shopRepo.findOne({
      where: { manager: { id: managerId } },
    });
    if (!shop) throw new NotFoundException('No shop found for this manager');

    const result = await this.orderRepo
      .createQueryBuilder('order')
      .select('SUM(order.totalPrice)', 'totalRevenue')
      .addSelect('COUNT(order.id)', 'totalOrders')
      .where('order.shopId = :shopId', { shopId: shop.id })
      .andWhere('order.status = :status', { status: 'complete' })
      .getRawOne();

    return {
      shopId: shop.id,
      totalRevenue: parseFloat(result.totalRevenue) || 0,
      totalOrders: parseInt(result.totalOrders) || 0,
    };
  }

  // Seed a test order (admin only — for Postman testing)
  async seedOrder(data: {
    totalPrice: number;
    address: string;
    customerId: number;
    shopId: number;
    productNames: string;
    status?: string;
  }) {
    const order = this.orderRepo.create(data);
    return this.orderRepo.save(order);
  }
}
