import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsPhoneNumber,
  IsString,
  Length,
  Matches,
  MaxLength,
} from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ description: 'Nombre del usuario', example: 'nombre-nuevo' })
  @IsNotEmpty({ message: 'El nombre no puede estar vacío' })
  @IsString({ message: 'el nombre es un string' })
  @Length(3, 20, { message: 'el nombre debe contener entre 3 a 20 caracteres' })
  name: string;

  @ApiProperty({
    description: 'Apellido del usuario',
    example: 'apellido-nuevo',
  })
  @IsNotEmpty({ message: 'El apellido no puede estar vacío' })
  @IsString({ message: 'el apellido es un string' })
  @Length(3, 20, {
    message: 'el apellido debe contener entre 3 a 20 caracteres',
  })
  lastname: string;

  @ApiProperty({ description: 'Telefono del usuario', example: '+56988310042' })
  @IsNotEmpty({ message: 'El teléfono no puede estar vacío' })
  @IsString({ message: 'el telefono es un string' })
  @Matches(/^\+569\d{8}$/, {
    message:
      'El teléfono debe tener el formato +569 seguido de 8 dígitos (ej: +56912345678)',
  })
  phone: string;

  @ApiProperty({ description: 'Email del usuario', example: 'nuevo@email.cl' })
  @IsNotEmpty({ message: 'El email no puede estar vacío' })
  @IsString({ message: 'el email es un string' })
  @IsEmail({}, { message: 'tiene que ser un mail valido' })
  @MaxLength(50, { message: 'debe tener como maximo 50 caracteres de largo' })
  email: string;

  @ApiProperty({ description: 'Password del usuario', example: '123456' })
  @IsNotEmpty({ message: 'La password no puede estar vacía' })
  @IsString({ message: 'la contraseña es un string' })
  @Length(6, 10, {
    message: 'la contraseña debe contener entre 6 a 10 caracteres',
  })
  password: string;
}
