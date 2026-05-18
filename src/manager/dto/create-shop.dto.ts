/*
Summary:
- DTO: manager creates a shop (only once)
*/
import { IsNotEmpty } from 'class-validator';

export class CreateShopDto {
  @IsNotEmpty()
  name!: string;
}
