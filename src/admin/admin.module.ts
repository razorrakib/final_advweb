import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Admin } from './admin.entity';
import { Manager } from '../manager/manager.entity';
import { Shop } from '../shop/shop.entity';
import { Product } from '../product/product.entity';
import { Order } from '../order/order.entity';
import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';

@Module({
  imports: [TypeOrmModule.forFeature([Admin, Manager, Shop, Product, Order])],
  controllers: [AdminController],
  providers: [AdminService],
})
export class AdminModule {}
