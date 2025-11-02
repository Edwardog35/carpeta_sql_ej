import {
  BadRequestException,
  HttpException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserDto } from './dto/user.dto';
import { Role } from './enums/role.enum';
import { ChangePasswordDto } from './dto/change-password.dto';
import { ChangeRoleDto } from './dto/change-role.dto';
import { LoginUserDto } from './dto/login-user.dto';
import { UserDao } from './dao/user.dao';
import { CartsService } from 'src/carts/carts.service';

@Injectable()
export class UsersService {
  constructor(
    private readonly userDao: UserDao,
    private readonly cartsService: CartsService,
  ) {}

  getUsers = (): UserDto[] => {
    try {
      return this.userDao.getUsers();
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };

  getUserById = (id: string): UserDto => {
    try {
      const user = this.userDao.getUserById(id);
      if (!user)
        throw new BadRequestException(
          `El usuario con id: ${id} no fue encontrado`,
        );
      return user;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };

  getUserByEmail = (email: string): UserDto => {
    try {
      const user = this.userDao.getUserByEmail(email);
      if (!user)
        throw new BadRequestException(
          `El usuario con email: ${email} no fue encontrado`,
        );
      return user;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };

  getUserByCartId = (id: string): UserDto => {
    try {
      const user = this.userDao.getUserByCartId(id);
      if (!user)
        throw new BadRequestException(
          `El carrito con id: ${id} no fue encontrado`,
        );
      return user;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };

  createUser = (createUserDto: CreateUserDto): UserDto => {
    try {
      const userExist = this.userDao.getUserByEmail(createUserDto.email);
      if (userExist)
        throw new BadRequestException(
          `Ya existe un usuario registrado con ese email..`,
        );
      const newUser = new UserDto(
        createUserDto.name,
        createUserDto.lastname,
        createUserDto.phone,
        createUserDto.email,
        createUserDto.password,
        Role.user,
        this.cartsService.createCart(),
      );
      this.userDao.createUser(newUser);
      return newUser;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };

  updateUser = (id: string, updateUserDto: UpdateUserDto): UserDto => {
    try {
      let user = this.getUserById(id);
      user.name = updateUserDto.name ?? user.name;
      user.lastname = updateUserDto.lastname ?? user.lastname;
      user.phone = updateUserDto.phone ?? user.phone;
      user.updatedAt = new Date();
      return user;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };

  loginUser = (loginUserDto: LoginUserDto): UserDto => {
    try {
      let user = this.getUserByEmail(loginUserDto.email);
      if (user.password !== loginUserDto.password) {
        user.loginAttempts++;
        throw new BadRequestException('Datos ingresados incorrectos..');
      }
      user.isActive = !user.isActive;
      user.loginAttempts = 0;
      return user;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };

  logoutUser = (id: string): UserDto => {
    try {
      let user = this.getUserById(id);
      user.isActive = false;
      return user;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };

  changePassword = (
    id: string,
    changePasswordDto: ChangePasswordDto,
  ): UserDto => {
    try {
      let user = this.getUserById(id);
      if (
        user.password !== changePasswordDto.oldPassword ||
        changePasswordDto.newPassword !== changePasswordDto.repeatPassword
      )
        throw new BadRequestException('Los campos no coinciden..');
      user.password = changePasswordDto.newPassword;
      user.updatedAt = new Date();
      return user;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };

  changeRole = (id: string, changeRoleDto: ChangeRoleDto) => {
    try {
      let user = this.getUserById(id);
      user.role = changeRoleDto.role;
      user.updatedAt = new Date();
      return user;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };
}
