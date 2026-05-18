/*
Summary:
- Manager table: can own at most one shop (1:1)
- shop relation is optional until created
*/
import { Entity, PrimaryGeneratedColumn, Column, OneToOne } from 'typeorm';
import { Shop } from './shop.entity';

@Entity('managers')
export class Manager {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column({ unique: true })
  email!: string;

  @Column()
  password!: string; // hashed

  @Column()
  phone!: string;

  @OneToOne(() => Shop, (shop) => shop.manager, { nullable: true })
  shop?: Shop;
}
