/*
Summary:
- Manager logic:
  - createShop (only if manager has none)
  - createProduct/updateProduct restricted to manager's shop
  - view orders for their shop
  - analytics for their shop
*/
import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Manager } from '../entities/manager.entity';
import { Shop } from '../entities/shop.entity';
import { Product } from '../entities/product.entity';
import { Order, OrderStatus } from '../entities/order.entity';
import { OrderItem } from '../entities/order-item.entity';

import { CreateShopDto } from './dto/create-shop.dto';
import { CreateProductDto } from '../product/dto/create-product.dto';
import { UpdateProductDto } from '../product/dto/update-product.dto';

@Injectable()
export class ManagerService {
  constructor(
    @InjectRepository(Manager) private managerRepo: Repository<Manager>,
    @InjectRepository(Shop) private shopRepo: Repository<Shop>,
    @InjectRepository(Product) private productRepo: Repository<Product>,
    @InjectRepository(Order) private orderRepo: Repository<Order>,
    @InjectRepository(OrderItem) private itemRepo: Repository<OrderItem>,
  ) {}

  async createShop(managerId: number, dto: CreateShopDto) {
    const manager = await this.managerRepo.findOne({
      where: { id: managerId },
      relations: ['shop'],
    });
    if (!manager) throw new NotFoundException('Manager not found');
    if (manager.shop)
      throw new BadRequestException('Manager already has a shop');

    const shop = this.shopRepo.create({ name: dto.name, manager });
    return this.shopRepo.save(shop);
  }

  async addProduct(managerId: number, dto: CreateProductDto) {
    const manager = await this.managerRepo.findOne({
      where: { id: managerId },
      relations: ['shop'],
    });
    if (!manager?.shop) throw new BadRequestException('Create a shop first');

    const product = this.productRepo.create({
      ...dto,
      price: dto.price.toFixed(2),
      shop: manager.shop,
    });

    return this.productRepo.save(product);
  }

  async updateProduct(
    managerId: number,
    productId: number,
    dto: UpdateProductDto,
  ) {
    const manager = await this.managerRepo.findOne({
      where: { id: managerId },
      relations: ['shop'],
    });
    if (!manager?.shop) throw new BadRequestException('Create a shop first');

    const product = await this.productRepo.findOne({
      where: { id: productId },
      relations: ['shop'],
    });
    if (!product) throw new NotFoundException('Product not found');

    if (product.shop.id !== manager.shop.id)
      throw new ForbiddenException('Not your product');

    if (dto.price !== undefined) (product as any).price = dto.price.toFixed(2);
    if (dto.stock !== undefined) product.stock = dto.stock;
    if (dto.name !== undefined) product.name = dto.name;
    if (dto.description !== undefined) product.description = dto.description;
    if (dto.image !== undefined) product.image = dto.image;

    return this.productRepo.save(product);
  }

  async shopOrders(managerId: number) {
    const manager = await this.managerRepo.findOne({
      where: { id: managerId },
      relations: ['shop'],
    });
    if (!manager?.shop) throw new BadRequestException('Create a shop first');

    return this.orderRepo.find({ where: { shop: { id: manager.shop.id } } });
  }

  async shopTotalSales(managerId: number) {
    const manager = await this.managerRepo.findOne({
      where: { id: managerId },
      relations: ['shop'],
    });
    if (!manager?.shop) throw new BadRequestException('Create a shop first');

    const { sum } = await this.orderRepo
      .createQueryBuilder('o')
      .select('COALESCE(SUM(o.totalPrice),0)', 'sum')
      .where('o.shopId = :shopId', { shopId: manager.shop.id })
      .andWhere('o.status = :s', { s: OrderStatus.COMPLETE })
      .getRawOne();

    return { shopId: manager.shop.id, totalSales: sum };
  }

  async bestItemsForShop(managerId: number, limit = 5) {
    const manager = await this.managerRepo.findOne({
      where: { id: managerId },
      relations: ['shop'],
    });
    if (!manager?.shop) throw new BadRequestException('Create a shop first');

    // join order_items -> orders to filter by shop
    return this.itemRepo
      .createQueryBuilder('i')
      .innerJoin('i.order', 'o')
      .select('i.productNameSnapshot', 'product')
      .addSelect('SUM(i.quantity)', 'qtySold')
      .where('o.shopId = :shopId', { shopId: manager.shop.id })
      .groupBy('i.productNameSnapshot')
      .orderBy('SUM(i.quantity)', 'DESC')
      .limit(limit)
      .getRawMany();
  }
}
