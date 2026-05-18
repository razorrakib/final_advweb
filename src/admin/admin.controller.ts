/*
Summary:
- Admin endpoints (protected):
  POST /admin/managers         -> create manager
  GET  /admin/managers         -> view all managers
  GET  /admin/shops            -> view all shops
  GET  /admin/products         -> view all products
  GET  /admin/orders           -> view all orders
  GET  /admin/analytics/sales  -> total sales
  GET  /admin/analytics/shops  -> best selling shops
  GET  /admin/analytics/items  -> best selling items
*/
import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { AdminService } from './admin.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
//import { CreateManagerDto } from './dto/create-manager.dto';

@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
export class AdminController {
  constructor(private admin: AdminService) {}

  // @Post('managers')
  // createManager(@Body() dto: CreateManagerDto) {
  //   return this.admin.createManager(dto);
  // }

  @Get('managers')
  managers() {
    return this.admin.getAllManagers();
  }

  @Get('shops')
  shops() {
    return this.admin.getAllShops();
  }

  @Get('products')
  products() {
    return this.admin.getAllProducts();
  }

  @Get('orders')
  orders() {
    return this.admin.getAllOrders();
  }

  @Get('analytics/sales')
  totalSales() {
    return this.admin.totalSalesAllShops();
  }

  @Get('analytics/shops')
  bestShops(@Query('limit') limit?: string) {
    return this.admin.bestSellingShops(limit ? Number(limit) : 5);
  }

  @Get('analytics/items')
  bestItems(@Query('limit') limit?: string) {
    return this.admin.bestSellingItems(limit ? Number(limit) : 5);
  }
}
