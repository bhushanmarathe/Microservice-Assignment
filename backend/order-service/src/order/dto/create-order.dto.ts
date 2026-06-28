import { IsEmail, IsInt, IsString, Min } from 'class-validator';

export class CreateOrderDto {
  @IsString()
  customerName!: string;

  @IsEmail()
  customerEmail!: string;

  @IsInt()
  productId!: number;

  @IsInt()
  @Min(1)
  quantity!: number;
}
