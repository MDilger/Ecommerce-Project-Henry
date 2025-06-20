import { IsNotEmpty } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class CreateCategoryDto {
   @ApiProperty({
    example: 'Electrónica',
    description: 'Nombre de la categoría',
  })
  @IsNotEmpty()
  name: string;
}
