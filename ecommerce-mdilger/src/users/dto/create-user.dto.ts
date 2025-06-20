import { IsEmail, IsEmpty, IsNotEmpty, IsNumber, IsString, Matches, MaxLength, MinLength } from "class-validator";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class CreateUserDto {
  @ApiProperty({ example: 'Juan Pérez', description: 'Nombre completo del usuario' })
  @IsString()
  @MinLength(3)
  name: string;

  @ApiProperty({
    example: 'juan@example.com',
    description: 'Correo electrónico del usuario',
  })
  @IsNotEmpty()
  @IsEmail()
  email: string;

  @ApiProperty({
    example: 'Password123!',
    description: 'Contraseña con al menos una mayúscula, un número y un carácter especial',
    minLength: 8,
    maxLength: 15,
  })
  @IsNotEmpty()
  @MinLength(8)
  @MaxLength(15)
  @Matches(/^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=\[\]{};':"\\|,.<>/?]).+$/, {
    message:
      'La contraseña debe tener al menos una mayúscula, un número y un carácter especial',
  })
  password: string;

   @ApiProperty({
    example: 1123456789,
    description: 'Número de teléfono del usuario',
  })
  @IsNotEmpty()
  @IsNumber()
  phone?: number;

 @ApiProperty({
    example: 'Argentina',
    description: 'País del usuario',
    minLength: 5,
    maxLength: 20,
  })
  @IsNotEmpty()
  @IsString()
  @MinLength(5)
  @MaxLength(20)
  country?: string;

  @ApiProperty({
    example: 'Calle falsa 123',
    description: 'Direccion del usuario',
    minLength: 3,
    maxLength: 80,
  })
  @IsNotEmpty()
  @IsString()
  @MinLength(3)
  @MaxLength(80)
  address?: string;

  @ApiProperty({
    example: 'Buenos Aires',
    description: 'Ciudad del usuario',
    minLength: 5,
    maxLength: 20,
  })
  @IsNotEmpty()
  @IsString()
  @MinLength(5)
  @MaxLength(20)
  city?: string;

  @ApiPropertyOptional({
    example: false,
    description: 'Valor booleano para indicar si es administrador. No debe ser proporcionado por el cliente.',
  })
  @IsEmpty()
  isAdmin?:boolean;
}

export class LoginDto {
  @ApiProperty({
    example: 'juan@example.com',
    description: 'Correo electrónico del usuario',
  })
  @IsNotEmpty()
  @IsEmail()
  email: string;


 @ApiProperty({
    example: 'Password123!',
    description: 'Contraseña con al menos una mayúscula, un número y un carácter especial',
    minLength: 8,
    maxLength: 15,
  })
  @IsNotEmpty()
  @MinLength(8)
  @MaxLength(15)
  @Matches(/^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=\[\]{};':"\\|,.<>/?]).+$/, {
    message:
      'La contraseña debe tener al menos una mayúscula, un número y un carácter especial',
  })
  password: string;
}