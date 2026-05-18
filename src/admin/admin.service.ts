// ─────────────────────────────────────────────────────────────
// admin.service.ts
// Admin has master access to all tables and analytics.
//
// Features:
//  - Create admin (for seeding only)
//  - View all managers, shops, products, orders
//  - Total sales across all shops
//  - Best-selling shops by revenue
//  - Delete any manager or product
// ─────────────────────────────────────────────────────────────
import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { Admin } from './admin.entity';
import { Manager } from '../manager/manager.entity';
import { Shop } from '../shop/shop.entity';
import { Product } from '../product/product.entity';
import { Order } from '../order/order.entity';
import { CreateAdminDto } from './dto/create-admin.dto';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(Admin) private adminRepo: Repository<Admin>,
    @InjectRepository(Manager) private managerRepo: Repository<Manager>,
    @InjectRepository(Shop) private shopRepo: Repository<Shop>,
    @InjectRepository(Product) private productRepo: Repository<Product>,
    @InjectRepository(Order) private orderRepo: Repository<Order>,
  ) {}

  // Used to seed the first admin — remove this route in production
  async createAdmin(dto: CreateAdminDto) {
    const existing = await this.adminRepo.findOne({
      where: { email: dto.email },
    });
    if (existing)
      throw new ConflictException('An admin with this email already exists');

    const hashed = await bcrypt.hash(dto.password, 10);
    const admin = this.adminRepo.create({ ...dto, password: hashed });
    await this.adminRepo.save(admin);

    return { message: 'Admin created successfully' };
  }

  // View all managers and their shops
  getAllManagers() {
    return this.managerRepo.find({ relations: ['shop'] });
  }

  // View all shops and which manager owns them
  getAllShops() {
    return this.shopRepo.find({ relations: ['manager'] });
  }

  // View all products across all shops
  getAllProducts() {
    return this.productRepo.find({ relations: ['shop'] });
  }

  // View all orders
  getAllOrders() {
    return this.orderRepo.find();
  }

  // Analytics: total revenue and total completed orders across all shops
  async getTotalSales() {
    const result = await this.orderRepo
      .createQueryBuilder('order')
      .select('SUM(order.totalPrice)', 'totalRevenue')
      .addSelect('COUNT(order.id)', 'totalOrders')
      .where('order.status = :status', { status: 'complete' })
      .getRawOne();

    return {
      totalRevenue: parseFloat(result.totalRevenue) || 0,
      totalOrders: parseInt(result.totalOrders) || 0,
    };
  }

  // Analytics: rank shops by total revenue from completed orders
  async getBestShops() {
    return this.orderRepo
      .createQueryBuilder('order')
      .select('order.shopId', 'shopId')
      .addSelect('COUNT(order.id)', 'orderCount')
      .addSelect('SUM(order.totalPrice)', 'revenue')
      .where('order.status = :status', { status: 'complete' })
      .groupBy('order.shopId')
      .orderBy('"revenue"', 'DESC')
      .getRawMany();
  }

  // Delete a manager (and their shop/products if cascade is set)
  async deleteManager(id: number) {
    const manager = await this.managerRepo.findOne({ where: { id } });
    if (!manager) throw new NotFoundException('Manager not found');
    await this.managerRepo.remove(manager);
    return { message: 'Manager deleted successfully' };
  }

  // Delete any product
  async deleteProduct(id: number) {
    const product = await this.productRepo.findOne({ where: { id } });
    if (!product) throw new NotFoundException('Product not found');
    await this.productRepo.remove(product);
    return { message: 'Product deleted successfully' };
  }
}
