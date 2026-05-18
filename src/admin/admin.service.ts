/*
Summary:
- Admin business logic:
  - Create manager (bcrypt hash)
  - View all tables (simple list)
  - Analytics:
      total sales = sum(orders.totalPrice where status=complete)
      best shops = group by shop.id sum(totalPrice)
      best items = group by order_items.productNameSnapshot sum(quantity)
*/
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { Manager } from '../entities/manager.entity';
import { Shop } from '../entities/shop.entity';
import { Product } from '../entities/product.entity';
import { Order, OrderStatus } from '../entities/order.entity';
import { OrderItem } from '../entities/order-item.entity';
//import { CreateManagerDto } from './dto/create-manager.dto';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(Manager) private managerRepo: Repository<Manager>,
    @InjectRepository(Shop) private shopRepo: Repository<Shop>,
    @InjectRepository(Product) private productRepo: Repository<Product>,
    @InjectRepository(Order) private orderRepo: Repository<Order>,
    @InjectRepository(OrderItem) private itemRepo: Repository<OrderItem>,
  ) {}

  // async createManager(dto: CreateManagerDto) {
  //   const salt = await bcrypt.genSalt();
  //   const hashed = await bcrypt.hash(dto.password, salt);
  //   const manager = this.managerRepo.create({ ...dto, password: hashed });
  //   return this.managerRepo.save(manager);
  // }

  // "See all tables" endpoints
  getAllManagers() {
    return this.managerRepo.find({ relations: ['shop'] });
  }
  getAllShops() {
    return this.shopRepo.find({ relations: ['manager'] });
  }
  getAllProducts() {
    return this.productRepo.find();
  }
  getAllOrders() {
    return this.orderRepo.find();
  }

  // Analytics (global)
  async totalSalesAllShops() {
    const { sum } = await this.orderRepo
      .createQueryBuilder('o')
      .select('COALESCE(SUM(o.totalPrice),0)', 'sum')
      .where('o.status = :s', { s: OrderStatus.COMPLETE })
      .getRawOne();

    return { totalSales: sum };
  }

  async bestSellingShops(limit = 5) {
    return this.orderRepo
      .createQueryBuilder('o')
      .select('o.shopId', 'shopId')
      .addSelect('SUM(o.totalPrice)', 'totalSales')
      .where('o.status = :s', { s: OrderStatus.COMPLETE })
      .groupBy('o.shopId')
      .orderBy('SUM(o.totalPrice)', 'DESC')
      .limit(limit)
      .getRawMany();
  }

  async bestSellingItems(limit = 5) {
    return this.itemRepo
      .createQueryBuilder('i')
      .select('i.productNameSnapshot', 'product')
      .addSelect('SUM(i.quantity)', 'qtySold')
      .groupBy('i.productNameSnapshot')
      .orderBy('SUM(i.quantity)', 'DESC')
      .limit(limit)
      .getRawMany();
  }
}
