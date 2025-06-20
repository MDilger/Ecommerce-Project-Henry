import { ArrayNotEmpty, IsArray, IsNotEmpty } from "class-validator";
import { Product } from "src/products/entities/product.entity";
import { ApiProperty } from "@nestjs/swagger";

export class CreateOrderDto {
@IsNotEmpty()
@ApiProperty({
    example: '2d8c1a3f-21fb-4d17-a938-3cafa10fa0b9',
    description: 'ID del usuario que realiza la orden',
  })
userId: string;

@ApiProperty({
    example: [
      { id: '1a2b3c', quantity: 2 },
      { id: '4d5e6f', quantity: 1 },
    ],
    description: 'Lista de productos con cantidades (parcial)',
    type: [Object],
  })
@IsArray()
@ArrayNotEmpty()
products:Partial<Product>[];
}
