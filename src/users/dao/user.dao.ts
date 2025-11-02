import { Injectable } from '@nestjs/common';
import { UserDto } from '../dto/user.dto';
import { CartsService } from 'src/carts/carts.service';
import { Role } from '../enums/role.enum';

@Injectable()
export class UserDao {
  private users: UserDto[] = [];

  constructor(private readonly cartsService: CartsService) {
    this.users.push(
      new UserDto(
        'José Pablo',
        'Lubiano',
        '+56988310042',
        'lubiano83@gmail.com',
        '123456',
        Role.developer,
        this.cartsService.createCart(),
      ),
    );
    this.users.push(
      new UserDto(
        'Gabriel',
        'Jones',
        '+56968337725',
        'jones.gabriel.a4@gmail.com',
        '123456',
        Role.developer,
        this.cartsService.createCart(),
      ),
    );
    this.users.push(
      new UserDto(
        'Eduardo',
        'Orellana',
        '+56999419236',
        'eduardoorellana@hotmail.com',
        '123456',
        Role.developer,
        this.cartsService.createCart(),
      ),
    );
  }

  getUsers = () => {
    return this.users;
  };

  getUserById = (id: string) => {
    return this.users.find((user) => user.id === id);
  };

  getUserByEmail = (email: string) => {
    return this.users.find((user) => user.email === email.toLowerCase().trim());
  };

  getUserByCartId = (id: string) => {
    return this.users.find((user) => user.cart.id === id);
  };

  createUser = (data: any) => {
    return this.users.push(data);
  };
}
