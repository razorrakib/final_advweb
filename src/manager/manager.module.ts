/*
Summary:
- ManagerModule wires:
  - shop creation
  - product CRUD for manager's shop
  - order queries + analytics (shop-scoped)
*/
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ManagerController } from './manager.controller';
import { ManagerService } from './manager.service';

import { Manager } from '../entities/manager.entity';
import { Shop } from '../entities/shop.entity';
import { Product } from '../entities/product.entity';
import { Order } from '../entities/order.entity';
import { OrderItem } from '../entities/order-item.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Manager, Shop, Product, Order, OrderItem]),
  ],
  controllers: [ManagerController],
  providers: [ManagerService],
})
export class ManagerModule {}
