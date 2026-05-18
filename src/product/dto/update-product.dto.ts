/*
Summary:
- DTO: update product fields (partial updates)
*/
import { IsInt, IsOptional, IsPositive, Min } from 'class-validator';

export class UpdateProductDto {
  @IsOptional()
  name?: string;

  @IsOptional()
  description?: string;

  @IsOptional()
  @IsPositive()
  price?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  stock?: number;

  @IsOptional()
  image?: string;
}
