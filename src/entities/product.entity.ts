/*
Summary:
- Product belongs to a shop (many products per shop)
- image is optional (nullable)
*/
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  Index,
} from 'typeorm';
import { Shop } from './shop.entity';

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn()
  id!: number;

  @Index()
  @Column()
  name!: string;

  @Column('text')
  description!: string;

  @Column('decimal', { precision: 10, scale: 2 })
  price!: string; // store as string for decimal safety

  @Column('int')
  stock!: number;

  @Column({ nullable: true })
  image?: string;

  @ManyToOne(() => Shop, (shop) => shop.products, { eager: true })
  shop!: Shop;
}
