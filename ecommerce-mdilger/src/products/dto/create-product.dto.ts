import { IsString, IsNotEmpty, IsNumber, IsPositive, IsOptional, IsUUID, Min } from "class-validator";


export class CreateProductDto {
  @IsString()
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  name: string;

  @IsString()
  @IsNotEmpty({ message: 'La descripción es obligatoria' })
  description: string;

  @IsNumber()
  @IsPositive({ message: 'El precio debe ser un número positivo' })
  price: number;

  @IsNumber()
  @Min(0, { message: 'El stock no puede ser negativo' })
  stock: number;

  @IsOptional()
  @IsString({ message: 'La imagen debe ser una URL válida' })
  imgUrl?: string;

  @IsUUID()
  @IsNotEmpty({ message: 'El ID de categoría es obligatorio' })
  categoryId: string;
}
