import { ApiProperty } from '@nestjs/swagger';
import { State } from '../enums/state.enum';
import { Category } from '../enums/category.enum';
import {
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsString,
  Length,
  Min,
} from 'class-validator';
import { Gender } from '../enums/gender.emun';
import { Size } from '../enums/size.enum';

export default class CreateProductDto {
  @ApiProperty({
    description: 'nombre del producto',
    example: 'Zapatillas Deportivas',
  })
  @IsNotEmpty({ message: 'El nombre no puede estar vacío' })
  @IsString({ message: 'el nombre es un string' })
  @Length(3, 30, { message: 'El nombre debe contener entre 3 a 30 caracteres' })
  name: string;

  @ApiProperty({
    description: 'descripcion del producto',
    example: 'Zapatillas para niños de 6 a 8 años, ideales para correr',
  })
  @IsNotEmpty({ message: 'La descripcion no puede estar vacía' })
  @IsString({ message: 'la desripcion es un string' })
  @Length(30, 100, {
    message: 'La descripcion debe contener entre 30 a 100 caracteres',
  })
  descripction: string;

  @ApiProperty({
    description: 'categoria del producto',
    example: Category.category3,
  })
  @IsNotEmpty({ message: 'La categoria no puede estar vacía' })
  @IsString({ message: 'la categoria es un string' })
  @IsEnum(Category, {
    message:
      'La categoria debe ser uno de los valores válidos del enum Category',
  })
  category: Category;

  @ApiProperty({
    description: 'talla del producto',
    example: Size.size1,
  })
  @IsNotEmpty({ message: 'El tamaño no puede estar vacío' })
  @IsString({ message: 'la categoria es un string' })
  @IsEnum(Size, {
    message: 'La talla debe ser uno de los valores válidos del enum Size',
  })
  size: Size;

  @ApiProperty({ description: 'cantidad del producto', example: 5, minimum: 1 })
  @IsNotEmpty({ message: 'La cantidad no puede estar vacía' })
  @IsInt({ message: 'la cantidad es un numero' })
  @Min(1, { message: 'la cantidad minima es 1' })
  quantity: number;

  @ApiProperty({
    description: 'precio del producto',
    example: 25000,
    minimum: 100,
  })
  @IsNotEmpty({ message: 'El precio no puede estar vacío' })
  @IsInt({ message: 'el precio es un numero' })
  @Min(100, { message: 'el precio minimo es 100' })
  price: number;

  @ApiProperty({ description: 'estado del producto', example: State.likeNew })
  @IsNotEmpty({ message: 'El estado no puede estar vacío' })
  @IsString({ message: 'el estado es un string' })
  @IsEnum(State, {
    message: 'El estado debe ser uno de los valores válidos del enum State',
  })
  state: State;

  @ApiProperty({ description: 'genero del producto', example: Gender.male })
  @IsNotEmpty({ message: 'El genero no puede estar vacío' })
  @IsString({ message: 'el genero es un string' })
  @IsEnum(Gender, {
    message: 'El genero debe ser uno de los valores válidos del enum Gender',
  })
  gender: Gender;
}
