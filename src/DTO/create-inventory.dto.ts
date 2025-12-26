import { IsNumber } from 'class-validator';

export class CreateInventoryDto {
  @IsNumber()
  productId: number;

  @IsNumber()
  quantity: number;
}
