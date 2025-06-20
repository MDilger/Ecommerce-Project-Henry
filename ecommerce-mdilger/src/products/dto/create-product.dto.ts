import { IsString, IsNotEmpty, IsNumber, IsPositive, IsOptional, IsUUID, Min } from "class-validator";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";


export class CreateProductDto {
   @ApiProperty({
    example: 'Smartphone',
    description: 'Nombre del producto',
  })
  @IsString()
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  name: string;


  @ApiProperty({
    example: 'Smartphone de última generación con pantalla AMOLED',
    description: 'Descripción del producto',
  })
  @IsString()
  @IsNotEmpty({ message: 'La descripción es obligatoria' })
  description: string;

  @ApiProperty({
    example: 599.99,
    description: 'Precio del producto (debe ser positivo)',
  })
  @IsNumber()
  @IsPositive({ message: 'El precio debe ser un número positivo' })
  price: number;

  @ApiProperty({
    example: 20,
    description: 'Cantidad en stock del producto',
  })
  @IsNumber()
  @Min(0, { message: 'El stock no puede ser negativo' })
  stock: number;

  @ApiPropertyOptional({
    example: 'https://example.com/image.png',
    description: 'URL de la imagen del producto (opcional)',
  })
  @IsOptional()
  @IsString({ message: 'La imagen debe ser una URL válida' })
  imgUrl?: string;

  @ApiProperty({
    example: 'a3f1d0a1-5aee-4dc6-bc77-d66d6a7f5193',
    description: 'ID de la categoría a la que pertenece el producto',
  })
  @IsUUID()
  @IsNotEmpty({ message: 'El ID de categoría es obligatorio' })
  categoryId: string;
}
