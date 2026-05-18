// ─────────────────────────────────────────────────────────────
// shop.controller.ts
//
// POSTMAN ENDPOINTS:
//   POST /shop          — Create a shop (Manager JWT)
//   GET  /shop/mine     — Get own shop + products (Manager JWT)
// ─────────────────────────────────────────────────────────────
import {
  Controller,
  Post,
  Get,
  Body,
  UseGuards,
  Request,
} from '@nestjs/common';
import { ShopService } from './shop.service';
import { CreateShopDto } from './dto/create-shop.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';

@Controller('shop')
export class ShopController {
  constructor(private shopService: ShopService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.MANAGER)
  @Post()
  createShop(@Request() req, @Body() dto: CreateShopDto) {
    return this.shopService.createShop(req.user.id, dto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.MANAGER)
  @Get('mine')
  getMyShop(@Request() req) {
    return this.shopService.getMyShop(req.user.id);
  }
}
