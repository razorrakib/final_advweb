/*
Summary:
- DTO: create product
*/
import {
  IsInt,
  IsNotEmpty,
  IsPositive,
  Min,
  IsOptional,
} from 'class-validator';

export class CreateProductDto {
  @IsNotEmpty()
  name!: string;

  @IsNotEmpty()
  description!: string;

  @IsPositive()
  price!: number;

  @IsInt()
  @Min(0)
  stock!: number;

  @IsOptional()
  image?: string;
}
