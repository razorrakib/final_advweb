/*
Summary:
- Creates order + order items
- Decreases product stock
- Calculates totalPrice
- Sets productNameConcat (legacy requirement)
*/
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Shop } from '../entities/shop.entity';
import { Product } from '../entities/product.entity';
import { Order } from '../entities/order.entity';
import { OrderItem } from '../entities/order-item.entity';
import { CreateOrderDto } from './dto/create-order.dto';

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(Shop) private shopRepo: Repository<Shop>,
    @InjectRepository(Product) private productRepo: Repository<Product>,
    @InjectRepository(Order) private orderRepo: Repository<Order>,
    @InjectRepository(OrderItem) private itemRepo: Repository<OrderItem>,
  ) {}

  async create(dto: CreateOrderDto) {
    const shop = await this.shopRepo.findOne({ where: { id: dto.shopId } });
    if (!shop) throw new NotFoundException('Shop not found');

    let total = 0;
    const items: OrderItem[] = [];
    const names: string[] = [];

    for (const it of dto.items) {
      const product = await this.productRepo.findOne({
        where: { id: it.productId },
      });
      if (!product)
        throw new NotFoundException(`Product ${it.productId} not found`);
      if (product.shop.id !== shop.id)
        throw new BadRequestException('Product not in this shop');
      if (product.stock < it.quantity)
        throw new BadRequestException(`Not enough stock for ${product.name}`);

      product.stock -= it.quantity;
      await this.productRepo.save(product);

      const price = Number(product.price);
      total += price * it.quantity;

      names.push(product.name);

      const oi = this.itemRepo.create({
        product,
        quantity: it.quantity,
        priceAtPurchase: price.toFixed(2),
        productNameSnapshot: product.name,
      });
      items.push(oi);
    }

    const order = this.orderRepo.create({
      shop,
      customerId: dto.customerId,
      address: dto.address,
      totalPrice: total.toFixed(2),
      productNameConcat: names.join(', '),
      items,
    });

    return this.orderRepo.save(order);
  }
}
