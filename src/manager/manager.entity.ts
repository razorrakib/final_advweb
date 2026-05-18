// ─────────────────────────────────────────────────────────────
// manager.entity.ts
// The FK lives on the Shop side (shop has manager_id column).
// Manager gets a virtual "shop" relation for easy querying.
// ─────────────────────────────────────────────────────────────
import { Entity, PrimaryGeneratedColumn, Column, OneToOne } from 'typeorm';
import { Shop } from '../shop/shop.entity';

@Entity()
export class Manager {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column({ unique: true })
  email!: string;

  @Column()
  password!: string; // bcrypt hash

  @Column()
  phone!: string;

  // Inverse side — the actual foreign key column is in the Shop table
  @OneToOne(() => Shop, (shop) => shop.manager)
  shop!: Shop;
}
