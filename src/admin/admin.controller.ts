import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';
import { ProductDao } from 'src/products/dao/product.dao';
import ProductDto from 'src/products/dto/product.dto';
import { UserDao } from 'src/users/dao/user.dao';

@Controller('admin')
export class AdminController {
  constructor(
    private readonly productDao: ProductDao,
    private readonly userDao: UserDao,
  ) {}

  @Get('users-registered')
  @ApiResponse({
    status: 200,
    description: 'Cuenta todos los usuarios registrados',
  })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiOperation({
    summary: 'Numero de usuarios registrados',
    description: 'Muestra la cantidad todos los usuarios registrados',
  })
  userRegistered(): number {
    return this.userDao.getUsers().length;
  }

  @Get('users-logged')
  @ApiResponse({
    status: 200,
    description: 'Cuenta todos los usuarios logeados',
  })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiOperation({
    summary: 'Numero de usuarios logeados',
    description: 'Muestra la cantidad todos los usuarios logeados',
  })
  usersLogged(): number {
    return this.userDao.getUsers().filter((user) => user.isActive === true)
      .length;
  }

  @Get('all-products')
  @ApiResponse({
    status: 200,
    description: 'Obtenemos todos los productos',
  })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiOperation({
    summary: 'Muestra todos los productos',
    description:
      'Muestra todos los productos, ya sean no disponibles o con stock igual a 0',
  })
  getAllProducts(): ProductDto[] {
    return this.productDao.getProducts();
  }
}
