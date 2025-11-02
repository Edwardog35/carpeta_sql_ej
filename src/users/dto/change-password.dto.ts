import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, Length } from 'class-validator';

export class ChangePasswordDto {
  @ApiProperty({
    description: 'Contraseña actual del usuario',
    example: '123456',
  })
  @IsNotEmpty({ message: 'La password no puede estar vacía' })
  @IsString({ message: 'la contraseña es un string' })
  oldPassword: string;

  @ApiProperty({
    description: 'Contraseña nueva del usuario',
    example: '654321',
  })
  @IsNotEmpty({ message: 'La password no puede estar vacía' })
  @IsString({ message: 'la contraseña es un string' })
  @Length(6, 10, {
    message: 'la contraseña debe contener entre 6 a 10 caracteres',
  })
  newPassword: string;

  @ApiProperty({
    description: 'Repetir contraseña nueva del usuario',
    example: '654321',
  })
  @IsNotEmpty({ message: 'La password no puede estar vacía' })
  @IsString({ message: 'la contraseña es un string' })
  @Length(6, 10, {
    message: 'la contraseña debe contener entre 6 a 10 caracteres',
  })
  repeatPassword: string;
}
