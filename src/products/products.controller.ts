import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseEnumPipe,
  Patch,
  Post,
  Query,
  UseFilters,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import CreateProductDto from './dto/create-product.dto';
import UpdateProductDto from './dto/update-product.dto';
import {
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { Category } from './enums/category.enum';
import { State } from './enums/state.enum';
import ProductDto from './dto/product.dto';
import { Gender } from './enums/gender.emun';
import { ExceptionErrorFilter } from 'src/filter/exception-error.filter';
import { Size } from './enums/size.enum';

@UseFilters(new ExceptionErrorFilter())
@ApiTags('Documentación Productos:')
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  @ApiResponse({
    status: 200,
    description: 'Todos los productos',
    type: ProductDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiQuery({
    name: 'category',
    required: false,
    type: String,
    description: 'Categoría del producto (opcional)',
    enum: [
      Category.category1,
      Category.category2,
      Category.category3,
      Category.category4,
      Category.category5,
      Category.category6,
      Category.category7,
      Category.category8,
      Category.category9,
    ],
  })
  @ApiQuery({
    name: 'state',
    required: false,
    type: String,
    description: 'Estado del producto (opcional)',
    enum: [State.withOutDetail, State.likeNew, State.lowUsage],
  })
  @ApiQuery({
    name: 'gender',
    required: false,
    type: String,
    description: 'Producto por genero (opcional)',
    enum: [Gender.male, Gender.female, Gender.unisex],
  })
  @ApiQuery({
    name: 'size',
    required: false,
    type: String,
    description: 'Producto por talla (opcional)',
    enum: [
      Size.size1,
      Size.size2,
      Size.size3,
      Size.size4,
      Size.size5,
      Size.size6,
      Size.size7,
      Size.size8,
      Size.size9,
      Size.size10,
    ],
  })
  @ApiOperation({
    summary: 'Muestra los productos',
    description:
      'Muestra los productos pudiendo filtrar por la categoria, estado, genero o talla.',
  })
  getProducts(
    @Query('category', new ParseEnumPipe(Category, { optional: true }))
    category?: string,
    @Query('state', new ParseEnumPipe(State, { optional: true }))
    state?: string,
    @Query('gender', new ParseEnumPipe(Gender, { optional: true }))
    gender?: string,
    @Query('size', new ParseEnumPipe(Size, { optional: true }))
    size?: string,
  ): ProductDto[] {
    return this.productsService.getProducts(category, state, gender, size);
  }

  @Get(':id')
  @ApiResponse({
    status: 200,
    description: 'Producto obtenido por el id',
    type: ProductDto,
  })
  @ApiResponse({ status: 404, description: 'Ese producto no existe' })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiParam({ name: 'id', description: 'id del producto' })
  @ApiOperation({
    summary: 'Muestra un producto',
    description: 'Muestra el detalle de un producto por el id',
  })
  getProductById(@Param('id') id: string): ProductDto {
    return this.productsService.getProductById(id);
  }

  @Post()
  @ApiResponse({
    status: 200,
    description: 'Producto creado con exito',
    type: ProductDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Ese producto con ese nombre ya existe',
  })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiBody({ type: CreateProductDto })
  @ApiOperation({
    summary: 'Crea un producto',
    description: 'Permite crear un producto ingresando los datos en el body',
  })
  createProduct(@Body() createProductDto: CreateProductDto): ProductDto {
    return this.productsService.createProduct(createProductDto);
  }

  @Patch(':id')
  @ApiResponse({
    status: 200,
    description: 'Producto modificado por el id',
    type: ProductDto,
  })
  @ApiResponse({ status: 404, description: 'Ese producto no existe' })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiParam({ name: 'id', description: 'id del producto' })
  @ApiBody({ type: UpdateProductDto })
  @ApiOperation({
    summary: 'Modifica un producto',
    description:
      'Permite modificar un producto ingresando los datos en el body y el id en el param',
  })
  updateProduct(
    @Param('id') id: string,
    @Body() updateProductDto: UpdateProductDto,
  ): ProductDto {
    return this.productsService.updateProduct(id, updateProductDto);
  }

  @Patch('outstanding/:id')
  @ApiResponse({
    status: 200,
    description: 'Producto modificado por el id',
    type: ProductDto,
  })
  @ApiResponse({ status: 404, description: 'Ese producto no existe' })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiParam({ name: 'id', description: 'id del producto' })
  @ApiOperation({
    summary: 'Producto destacado',
    description: 'Permite colocar un producto como destacado o no destacado',
  })
  changeOutstanding(@Param('id') id: string): ProductDto {
    return this.productsService.changeOutstanding(id);
  }

  @Delete(':id')
  @ApiResponse({
    status: 200,
    description: 'Producto eliminado por el id',
    type: ProductDto,
  })
  @ApiResponse({ status: 404, description: 'Ese producto no existe' })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiParam({ name: 'id', description: 'id del producto' })
  @ApiOperation({
    summary: 'Elimina un producto',
    description: 'Permite Eliminar un producto por el id',
  })
  deleteProduct(@Param('id') id: string): ProductDto {
    return this.productsService.deleteProduct(id);
  }

  @Patch('available/:id')
  @ApiResponse({
    status: 200,
    description: 'Producto modificado por el id',
    type: ProductDto,
  })
  @ApiResponse({ status: 404, description: 'Ese producto no existe' })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiParam({ name: 'id', description: 'id del producto' })
  @ApiOperation({
    summary: 'Producto disponible',
    description: 'Permite colocar un producto disponible o no disponible',
  })
  changeAvailable(@Param('id') id: string): ProductDto {
    return this.productsService.changeAvailable(id);
  }
}
