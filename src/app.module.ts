// ─────────────────────────────────────────────────────────────
// app.module.ts
// Root module. Connects to PostgreSQL and registers all modules.
// ─────────────────────────────────────────────────────────────
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';

import { Admin } from './admin/admin.entity';
import { Manager } from './manager/manager.entity';
import { Shop } from './shop/shop.entity';
import { Product } from './product/product.entity';
import { Order } from './order/order.entity';

import { AuthModule } from './auth/auth.module';
import { AdminModule } from './admin/admin.module';
import { ManagerModule } from './manager/manager.module';
import { ShopModule } from './shop/shop.module';
import { ProductModule } from './product/product.module';
import { OrderModule } from './order/order.module';

@Module({
  imports: [
    // Makes process.env variables available everywhere
    ConfigModule.forRoot({ isGlobal: true }),

    // TypeORM reads .env vars to connect to PostgreSQL
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432'),
      username: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASS || 'root',
      database: process.env.DB_NAME || 'ecommerce',
      entities: [Admin, Manager, Shop, Product, Order],
      synchronize: true, // Auto-creates/updates tables — TURN OFF in production!
    }),

    AuthModule,
    AdminModule,
    ManagerModule,
    ShopModule,
    ProductModule,
    OrderModule,
  ],
})
export class AppModule {}
