/*
Summary:
- Manager endpoints (JWT + role protected)
  POST /manager/shop                 -> create shop (once)
  POST /manager/products             -> add product
  PATCH /manager/products/:id        -> update product
  GET /manager/orders                -> list shop orders
  GET /manager/analytics/sales       -> total sales for shop
  GET /manager/analytics/items       -> best-selling items for shop
*/
import {
  Body,
  Controller,
  Get,
  Patch,
  Post,
  Param,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ManagerService } from './manager.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

import { CreateShopDto } from './dto/create-shop.dto';
import { CreateProductDto } from '../product/dto/create-product.dto';
import { UpdateProductDto } from '../product/dto/update-product.dto';

@Controller('manager')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('manager')
export class ManagerController {
  constructor(private manager: ManagerService) {}

  @Post('shop')
  createShop(@Req() req: any, @Body() dto: CreateShopDto) {
    return this.manager.createShop(req.user.sub, dto);
  }

  @Post('products')
  addProduct(@Req() req: any, @Body() dto: CreateProductDto) {
    return this.manager.addProduct(req.user.sub, dto);
  }

  @Patch('products/:id')
  updateProduct(
    @Req() req: any,
    @Param('id') id: string,
    @Body() dto: UpdateProductDto,
  ) {
    return this.manager.updateProduct(req.user.sub, Number(id), dto);
  }

  @Get('orders')
  orders(@Req() req: any) {
    return this.manager.shopOrders(req.user.sub);
  }

  @Get('analytics/sales')
  sales(@Req() req: any) {
    return this.manager.shopTotalSales(req.user.sub);
  }

  @Get('analytics/items')
  bestItems(@Req() req: any, @Query('limit') limit?: string) {
    return this.manager.bestItemsForShop(
      req.user.sub,
      limit ? Number(limit) : 5,
    );
  }
}
