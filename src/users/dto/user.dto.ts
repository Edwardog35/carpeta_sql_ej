import { ApiProperty } from '@nestjs/swagger';
import { randomUUID } from 'crypto';
import { Role } from '../enums/role.enum';
import CartDto from 'src/carts/dto/cart.dto';

export class UserDto {
  @ApiProperty({
    description: 'Id del usuario',
    example: '1e2f5d9c-8a47-4f26-9e3b-23a0e8a1b567',
  })
  id: string;

  @ApiProperty({ description: 'Nombre del usuario', example: 'nombre-nuevo' })
  name: string;

  @ApiProperty({
    description: 'Apellido del usuario',
    example: 'apellido-nuevo',
  })
  lastname: string;

  @ApiProperty({ description: 'Email del usuario', example: 'nuevo@email.com' })
  email: string;

  @ApiProperty({ description: 'Password del usuario', example: '123456' })
  password: string;

  @ApiProperty({ description: 'Telefono del usuario', example: '+56912345678' })
  phone: string;

  @ApiProperty({ description: 'Usuario activo', example: false })
  isActive: boolean;

  @ApiProperty({
    description: 'Role del usuario',
    enum: Role,
    example: Role.user,
  })
  role: Role;

  @ApiProperty({
    description: 'id del carrito',
    example: '7c1e9a2b-4d5a-4b6f-9a2e-8f1c34d9b8a1',
  })
  cart: CartDto;

  @ApiProperty({
    description: 'Fecha de Registro',
    example: 'Sat Nov 02 2025 12:41:36 GMT-0300 (Chile Summer Time)',
  })
  createdAt: Date;

  @ApiProperty({
    description: 'Fecha de Modificacion',
    example: 'Sat Nov 02 2025 15:00:00 GMT-0300 (Chile Summer Time)',
  })
  updatedAt: Date;

  @ApiProperty({ description: 'Intento de login', example: 1 })
  loginAttempts: number;

  constructor(
    name: string,
    lastname: string,
    phone: string,
    email: string,
    password: string,
    role: Role,
    cart: CartDto,
  ) {
    this.id = randomUUID();
    this.name = name.toLocaleLowerCase().trim();
    this.lastname = lastname.toLowerCase().trim();
    this.phone = phone.trim();
    this.email = email.toLocaleLowerCase().trim();
    this.password = password.trim();
    this.isActive = false;
    this.role = role;
    this.cart = cart;
    this.createdAt = new Date();
    this.updatedAt = new Date();
    this.loginAttempts = 0;
  }
}
