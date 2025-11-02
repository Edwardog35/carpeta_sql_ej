import { Injectable } from '@nestjs/common';
import CartDto from '../dto/cart.dto';

@Injectable()
export class CartDao {
  private carts: CartDto[] = [];

  getCarts = () => {
    return this.carts;
  };

  getCartById = (id: string) => {
    return this.carts.find((cart) => cart.id === id);
  };

  createCart = (data: any) => {
    return this.carts.push(data);
  };

  deleteCart = (id: string) => {
    return this.carts.filter((cart) => cart.id !== id);
  };
}
