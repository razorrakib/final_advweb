// ─────────────────────────────────────────────────────────────
// order.entity.ts
// customerId and shopId are plain number columns for now.
// They'll become proper FK relations when Customer entity is added.
// ─────────────────────────────────────────────────────────────
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity()
export class Order {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column('decimal', { precision: 10, scale: 2 })
  totalPrice!: number;

  @Column({ default: 'pending' })
  status!: string; // 'pending' | 'complete'

  @Column()
  address!: string;

  @Column()
  customerId!: number; // Will be FK to Customer once that module is built

  @Column()
  shopId!: number; // Used for per-shop analytics

  // Products in the order as a comma-separated string, e.g. "Apple, Milk, Bread"
  @Column()
  productNames!: string;

  @CreateDateColumn()
  createdAt!: Date;
}
