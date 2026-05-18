// ─────────────────────────────────────────────────────────────
// shop.entity.ts
// The FK (manager_id column) lives on this table.
// @JoinColumn() tells TypeORM to put the FK here.
// ─────────────────────────────────────────────────────────────
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
  OneToMany,
  CreateDateColumn,
} from 'typeorm';
import { Manager } from '../manager/manager.entity';
import { Product } from '../product/product.entity';

@Entity()
export class Shop {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  // FK is on this side — shop table gets a "managerId" column
  @OneToOne(() => Manager, (manager) => manager.shop)
  @JoinColumn()
  manager!: Manager;

  @OneToMany(() => Product, (product) => product.shop)
  products!: Product[];

  @CreateDateColumn()
  creationDate!: Date; // auto-set by TypeORM on insert
}
