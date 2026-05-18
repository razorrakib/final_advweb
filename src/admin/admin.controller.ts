// ─────────────────────────────────────────────────────────────
// admin.controller.ts
// All routes except /admin/seed require Admin JWT.
//
// POSTMAN ENDPOINTS:
//   POST   /admin/seed                — Create first admin (no auth needed)
//   GET    /admin/managers            — List all managers
//   GET    /admin/shops               — List all shops
//   GET    /admin/products            — List all products
//   GET    /admin/orders              — List all orders
//   GET    /admin/analytics/sales     — Total revenue + order count
//   GET    /admin/analytics/shops     — Best shops by revenue
//   DELETE /admin/manager/:id         — Delete a manager
//   DELETE /admin/product/:id         — Delete a product
// ─────────────────────────────────────────────────────────────
import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Body,
  UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
import { AdminService } from './admin.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { CreateAdminDto } from './dto/create-admin.dto';

@Controller('admin')
export class AdminController {
  constructor(private adminService: AdminService) {}

  // ⚠️  No guard — only for initial setup. Remove in production!
  @Post('seed')
  createAdmin(@Body() dto: CreateAdminDto) {
    return this.adminService.createAdmin(dto);
  }

  // All routes below require a valid Admin JWT
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Get('managers')
  getAllManagers() {
    return this.adminService.getAllManagers();
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Get('shops')
  getAllShops() {
    return this.adminService.getAllShops();
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Get('products')
  getAllProducts() {
    return this.adminService.getAllProducts();
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Get('orders')
  getAllOrders() {
    return this.adminService.getAllOrders();
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Get('analytics/sales')
  getTotalSales() {
    return this.adminService.getTotalSales();
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Get('analytics/shops')
  getBestShops() {
    return this.adminService.getBestShops();
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Delete('manager/:id')
  deleteManager(@Param('id', ParseIntPipe) id: number) {
    return this.adminService.deleteManager(id);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Delete('product/:id')
  deleteProduct(@Param('id', ParseIntPipe) id: number) {
    return this.adminService.deleteProduct(id);
  }
}
