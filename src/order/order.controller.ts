// ─────────────────────────────────────────────────────────────
// order.controller.ts
//
// POSTMAN ENDPOINTS:
//   POST /order/seed             — Seed a test order (Admin JWT)
//   GET  /order/mine             — Get own shop's orders (Manager JWT)
//   GET  /order/mine/analytics   — Shop sales totals (Manager JWT)
// ─────────────────────────────────────────────────────────────
import {
  Controller,
  Get,
  Post,
  Body,
  UseGuards,
  Request,
} from '@nestjs/common';
import { OrderService } from './order.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';

@Controller('order')
export class OrderController {
  constructor(private orderService: OrderService) {}

  // Admin-only: seed a test order for Postman testing
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Post('seed')
  seedOrder(@Body() body: any) {
    return this.orderService.seedOrder(body);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.MANAGER)
  @Get('mine')
  getMyOrders(@Request() req) {
    return this.orderService.getMyShopOrders(req.user.id);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.MANAGER)
  @Get('mine/analytics')
  getMyAnalytics(@Request() req) {
    return this.orderService.getMyShopSales(req.user.id);
  }
}
