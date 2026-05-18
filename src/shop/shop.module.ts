import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Shop } from './shop.entity';
import { Manager } from '../manager/manager.entity';
import { ShopController } from './shop.controller';
import { ShopService } from './shop.service';

@Module({
  imports: [TypeOrmModule.forFeature([Shop, Manager])],
  controllers: [ShopController],
  providers: [ShopService],
  exports: [ShopService], // exported so other modules (e.g. Order) can use it
})
export class ShopModule {}
