/*
Summary:
- AdminModule: admin endpoints + analytics
- Uses TypeORM repositories for entities admin wants to view
*/
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';

import { Admin } from '../entities/admin.entity';
import { Manager } from '../entities/manager.entity';
import { Shop } from '../entities/shop.entity';
import { Product } from '../entities/product.entity';
import { Order } from '../entities/order.entity';
import { OrderItem } from '../entities/order-item.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Admin, Manager, Shop, Product, Order, OrderItem]),
  ],
  controllers: [AdminController],
  providers: [AdminService],
})
export class AdminModule {}
