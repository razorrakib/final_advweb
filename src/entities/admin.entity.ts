/*
Summary:
- Admin table: master authority
- Password stored hashed (bcrypt)
*/
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('admins')
export class Admin {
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

  @CreateDateColumn()
  createdAt!: Date;
}
