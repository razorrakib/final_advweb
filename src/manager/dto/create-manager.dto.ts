/*
Summary:
- DTO for admin to create manager accounts
*/
import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class CreateManagerDto {
  @IsNotEmpty()
  name!: string;

  @IsEmail()
  email!: string;

  @MinLength(6)
  password!: string;

  @IsNotEmpty()
  phone!: string;
}
``;
