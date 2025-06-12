import { ArrayNotEmpty, IsArray, IsNotEmpty } from "class-validator";
import { Product } from "src/products/entities/product.entity";

export class CreateOrderDto {
@IsNotEmpty()
userId: string;


@IsArray()
@ArrayNotEmpty()
products:Partial<Product []>;
}
