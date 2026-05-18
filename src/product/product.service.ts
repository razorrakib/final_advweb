// ─────────────────────────────────────────────────────────────
// product.service.ts
// Manager can add/update/delete products only in their OWN shop.
// Admin uses admin.service.ts to view/delete any product.
// ─────────────────────────────────────────────────────────────
import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Product } from './product.entity';
import { Shop } from '../shop/shop.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product) private productRepo: Repository<Product>,
    @InjectRepository(Shop) private shopRepo: Repository<Shop>,
  ) {}

  // Add a product to the manager's shop
  async addProduct(managerId: number, dto: CreateProductDto) {
    const shop = await this.shopRepo.findOne({
      where: { manager: { id: managerId } },
    });
    if (!shop)
      throw new NotFoundException('Create a shop first before adding products');

    const product = this.productRepo.create({ ...dto, shop });
    await this.productRepo.save(product);
    return product;
  }

  // Get all products in the manager's shop
  async getMyProducts(managerId: number) {
    const shop = await this.shopRepo.findOne({
      where: { manager: { id: managerId } },
    });
    if (!shop) throw new NotFoundException('No shop found for this manager');

    return this.productRepo.find({ where: { shop: { id: shop.id } } });
  }

  // Update a product — manager can only update products in their shop
  async updateProduct(
    managerId: number,
    productId: number,
    dto: UpdateProductDto,
  ) {
    const product = await this.productRepo.findOne({
      where: { id: productId },
      relations: ['shop', 'shop.manager'],
    });

    if (!product) throw new NotFoundException('Product not found');

    // Check ownership
    if (product.shop.manager.id !== managerId) {
      throw new ForbiddenException('This product does not belong to your shop');
    }

    Object.assign(product, dto); // Apply only the provided fields
    await this.productRepo.save(product);
    return product;
  }

  // Delete a product — manager can only delete from their shop
  async deleteProduct(managerId: number, productId: number) {
    const product = await this.productRepo.findOne({
      where: { id: productId },
      relations: ['shop', 'shop.manager'],
    });

    if (!product) throw new NotFoundException('Product not found');

    if (product.shop.manager.id !== managerId) {
      throw new ForbiddenException('This product does not belong to your shop');
    }

    await this.productRepo.remove(product);
    return { message: 'Product deleted' };
  }

  // Best-selling product in a shop (by order count)
  async getBestSellingProduct(managerId: number) {
    const shop = await this.shopRepo.findOne({
      where: { manager: { id: managerId } },
    });
    if (!shop) throw new NotFoundException('No shop found');

    // This is a raw query — counts how often each product name appears in orders
    const result = await this.productRepo.manager
      .getRepository('order')
      .createQueryBuilder('order')
      .select('order.productNames', 'productNames')
      .addSelect('COUNT(order.id)', 'count')
      .where('order.shopId = :shopId', { shopId: shop.id })
      .groupBy('order.productNames')
      .orderBy('count', 'DESC')
      .limit(5)
      .getRawMany();

    return { shopId: shop.id, topProducts: result };
  }
}
