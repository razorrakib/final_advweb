/*
Summary:
- Order belongs to a shop (so manager can query orders for their shop)
- customerId stored as number (Customer entity not included yet per your scope)
- status enum: pending | complete
- orderItems used to support many products + analytics
*/
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  CreateDateColumn,
} from 'typeorm';
import { Shop } from './shop.entity';
import { OrderItem } from './order-item.entity';

export enum OrderStatus {
  PENDING = 'pending',
  COMPLETE = 'complete',
}

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column('decimal', { precision: 12, scale: 2 })
  totalPrice!: string;

  @Column({ type: 'enum', enum: OrderStatus, default: OrderStatus.PENDING })
  status!: OrderStatus;

  @Column('text')
  address!: string;

  @Column('int')
  customerId!: number;

  // optional legacy field from your requirement (concat names)
  @Column('text', { nullable: true })
  productNameConcat?: string;

  @ManyToOne(() => Shop, (shop) => shop.orders, { eager: true })
  shop!: Shop;

  @OneToMany(() => OrderItem, (item) => item.order, {
    cascade: true,
    eager: true,
  })
  items!: OrderItem[];

  @CreateDateColumn()
  createdAt!: Date;
}
