// ─────────────────────────────────────────────────────────────
// product.controller.ts
//
// POSTMAN ENDPOINTS:
//   POST   /product              — Add product to own shop (Manager JWT)
//   GET    /product/mine         — Get own shop's products (Manager JWT)
//   PATCH  /product/:id          — Update product (Manager JWT)
//   DELETE /product/:id          — Delete product (Manager JWT)
//   GET    /product/analytics    — Best-selling product in own shop
// ─────────────────────────────────────────────────────────────
import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Body,
  Param,
  UseGuards,
  Request,
  ParseIntPipe,
} from '@nestjs/common';
import { ProductService } from './product.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.MANAGER)
@Controller('product')
export class ProductController {
  constructor(private productService: ProductService) {}

  @Post()
  addProduct(@Request() req, @Body() dto: CreateProductDto) {
    return this.productService.addProduct(req.user.id, dto);
  }

  @Get('mine')
  getMyProducts(@Request() req) {
    return this.productService.getMyProducts(req.user.id);
  }

  @Get('analytics')
  getBestSelling(@Request() req) {
    return this.productService.getBestSellingProduct(req.user.id);
  }

  @Patch(':id')
  updateProduct(
    @Request() req,
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateProductDto,
  ) {
    return this.productService.updateProduct(req.user.id, id, dto);
  }

  @Delete(':id')
  deleteProduct(@Request() req, @Param('id', ParseIntPipe) id: number) {
    return this.productService.deleteProduct(req.user.id, id);
  }
}
