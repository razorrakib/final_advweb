// ─────────────────────────────────────────────────────────────
// admin.entity.ts
// Maps to the "admin" table in PostgreSQL.
// Validation lives in the DTO, not here — keeps entity clean.
// ─────────────────────────────────────────────────────────────
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Admin {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column({ unique: true })
  email!: string;

  @Column()
  password!: string; // Always stored as a bcrypt hash

  @Column()
  phone!: string;
}
