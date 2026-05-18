/*
Summary:
- Shop table: belongs to exactly one manager (1:1)
- creationDate stored automatically
*/
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
  CreateDateColumn,
  OneToMany,
} from 'typeorm';
import { Manager } from './manager.entity';
import { Product } from './product.entity';
import { Order } from './order.entity';

@Entity('shops')
export class Shop {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  name!: string;

  @OneToOne(() => Manager, (manager) => manager.shop, { eager: true })
  @JoinColumn()
  manager!: Manager;

  @CreateDateColumn()
  creationDate!: Date;

  @OneToMany(() => Product, (p) => p.shop)
  products!: Product[];

  @OneToMany(() => Order, (o) => o.shop)
  orders!: Order[];
}
