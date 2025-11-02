import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Put,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
import { ChangeRoleDto } from './dto/change-role.dto';
import { LoginUserDto } from './dto/login-user.dto';
import {
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { UserDto } from './dto/user.dto';

@Controller('users')
@ApiTags('Documentación Usuarios:')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @ApiResponse({
    status: 200,
    description: 'Todos los usuarios',
    type: UserDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiOperation({
    summary: 'Muestra los usuarios',
    description: 'Muestra todos los usuarios registrados',
  })
  getUsers(): UserDto[] {
    return this.usersService.getUsers();
  }

  @Get(':id')
  @ApiResponse({
    status: 200,
    description: 'Usuario obtenido por el id',
    type: UserDto,
  })
  @ApiResponse({ status: 404, description: 'Ese usuario no existe' })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiParam({ name: 'id', description: 'id del usuario' })
  @ApiOperation({
    summary: 'Muestra un usuario',
    description: 'Muestra el detalle de un usuario por el id',
  })
  getUserById(@Param('id') id: string): UserDto {
    return this.usersService.getUserById(id);
  }

  @Get('cart/:cid')
  @ApiResponse({
    status: 200,
    description: 'Usuario obtenido por el cart id',
    type: UserDto,
  })
  @ApiResponse({ status: 404, description: 'Ese usuario no existe' })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiParam({ name: 'cid', description: 'id del carrito del usuario' })
  @ApiOperation({
    summary: 'Muestra un usuario',
    description: 'Muestra el detalle de un usuario por el id del carrito',
  })
  getUserByCartId(@Param('cid') cid: string): UserDto {
    return this.usersService.getUserByCartId(cid);
  }

  @Post()
  @ApiResponse({
    status: 200,
    description: 'Usuario creado con exito',
    type: UserDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Ya existe un usuario con ese email..',
  })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiBody({ type: CreateUserDto })
  @ApiOperation({
    summary: 'Crea un usuario',
    description: 'Permite crear un usuario ingresando los datos en el body',
  })
  createUser(@Body() createUserDto: CreateUserDto): UserDto {
    return this.usersService.createUser(createUserDto);
  }

  @Put(':id')
  @ApiResponse({
    status: 200,
    description: 'Usuario modificado por el id',
    type: UserDto,
  })
  @ApiResponse({ status: 404, description: 'Ese usuario no existe' })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiParam({ name: 'id', description: 'id del usuario' })
  @ApiBody({ type: UpdateUserDto })
  @ApiOperation({
    summary: 'Modifica un usuario',
    description:
      'Permite modificar un usuario ingresando los datos en el body y el id en el param',
  })
  updateUser(
    @Param('id') id: string,
    @Body() updateUserDto: UpdateUserDto,
  ): UserDto {
    return this.usersService.updateUser(id, updateUserDto);
  }

  @Post(':id')
  @ApiResponse({
    status: 200,
    description: 'Login del usuario con exito',
    type: UserDto,
  })
  @ApiResponse({ status: 404, description: 'Ese usuario no existe' })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiBody({ type: LoginUserDto })
  @ApiOperation({
    summary: 'Login de un usuario',
    description:
      'Permite hacer login un usuario pasando la id por param y la password por el body',
  })
  loginUser(@Body() loginUserDto: LoginUserDto): UserDto {
    return this.usersService.loginUser(loginUserDto);
  }

  @Delete(':id')
  @ApiResponse({
    status: 200,
    description: 'Logout del usuario con exito',
    type: UserDto,
  })
  @ApiResponse({ status: 404, description: 'Ese usuario no existe' })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiParam({ name: 'id', description: 'id del usuario' })
  @ApiOperation({
    summary: 'logout de un usuario',
    description: 'Permite hacer logout un usuario pasando el id por params',
  })
  logoutUser(@Param('id') id: string): UserDto {
    return this.usersService.logoutUser(id);
  }

  @Patch('password/:id')
  @ApiResponse({
    status: 200,
    description: 'Usuario modificado por el id',
    type: UserDto,
  })
  @ApiResponse({ status: 404, description: 'Ese usuario no existe' })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiParam({ name: 'id', description: 'id del usuario' })
  @ApiBody({ type: ChangePasswordDto })
  @ApiOperation({
    summary: 'Modifica la password de un usuario',
    description:
      'Permite modificar la password de un usuario ingresando los datos en el body y el id en el param',
  })
  changePassword(
    @Param('id') id: string,
    @Body() changePasswordDto: ChangePasswordDto,
  ): UserDto {
    return this.usersService.changePassword(id, changePasswordDto);
  }

  @Patch('role/:id')
  @ApiResponse({
    status: 200,
    description: 'Usuario modificado por el id',
    type: UserDto,
  })
  @ApiResponse({ status: 404, description: 'Ese usuario no existe' })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiParam({ name: 'id', description: 'id del usuario' })
  @ApiBody({ type: ChangeRoleDto })
  @ApiOperation({
    summary: 'Modifica el role de un usuario',
    description:
      'Permite modificar el role de un usuario ingresando los datos en el body y el id en el param',
  })
  changeRole(
    @Param('id') id: string,
    @Body() changeRoleDto: ChangeRoleDto,
  ): UserDto {
    return this.usersService.changeRole(id, changeRoleDto);
  }
}
