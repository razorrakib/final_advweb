/*
Summary:
- DTO for creating an admin (use once to bootstrap, then protect/disable)
*/
import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class RegisterAdminDto {
  @IsNotEmpty()
  name!: string;

  @IsEmail()
  email!: string;

  @MinLength(6)
  password!: string;

  @IsNotEmpty()
  phone!: string;
}
