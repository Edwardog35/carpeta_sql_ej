import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  Length,
  MaxLength,
} from 'class-validator';

export class LoginUserDto {
  @ApiProperty({
    description: 'Email del usuario',
    example: 'lubiano83@gmail.com',
  })
  @IsNotEmpty({ message: 'El email no puede estar vacío' })
  @IsString({ message: 'el email es un string' })
  @IsEmail({}, { message: 'Debe ingresar un email válido' })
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
