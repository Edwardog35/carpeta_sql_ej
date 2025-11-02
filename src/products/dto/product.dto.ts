import { ApiProperty } from '@nestjs/swagger';
import { Category } from '../enums/category.enum';
import { State } from '../enums/state.enum';
import { Gender } from '../enums/gender.emun';
import { Size } from '../enums/size.enum';

export default class ProductDto {
  @ApiProperty({
    description: 'id del producto',
    example: '3d6a4b8f-9c2a-4e7e-93d9-1f3b8c2e74d1',
  })
  id: string;

  @ApiProperty({
    description: 'nombre del producto',
    example: 'nuevo-producto',
  })
  name: string;

  @ApiProperty({
    description: 'descripcion del producto',
    example: 'descripcion-nuevo-producto',
  })
  descripction: string;

  @ApiProperty({
    description: 'categoria del producto',
    example: Category.category1,
  })
  category: Category;

  @ApiProperty({ description: 'talla del producto', example: Size.size1 })
  size: Size;

  @ApiProperty({ description: 'cantidad del producto', example: 1 })
  quantity: number;

  @ApiProperty({ description: 'precio del producto', example: 10000 })
  price: number;

  @ApiProperty({ description: 'producto destacado o no', example: false })
  outstanding: boolean;

  @ApiProperty({ description: 'estado del producto', example: State.lowUsage })
  state: State;

  @ApiProperty({ description: 'genero del producto', example: Gender.unisex })
  gender: Gender;

  @ApiProperty({ description: 'producto disponible o no', example: true })
  available: boolean;

  constructor(
    id: string,
    name: string,
    descripction: string,
    category: Category,
    size: Size,
    quantity: number,
    price: number,
    state: State,
    gender: Gender,
  ) {
    this.id = id;
    this.name = name.toLowerCase().trim();
    this.descripction = descripction.toLowerCase().trim();
    this.category = category;
    this.size = size;
    this.quantity = Number(quantity);
    this.price = Number(price);
    this.outstanding = false;
    this.state = state;
    this.gender = gender;
    this.available = true;
  }
}
