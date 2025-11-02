import {
  HttpException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import CartDto from './dto/cart.dto';
import { randomUUID } from 'crypto';
import { CartDao } from './dao/cart.dao';

@Injectable()
export class CartsService {
  constructor(private readonly cartDao: CartDao) {}

  getCarts = (): CartDto[] => {
    try {
      return this.cartDao.getCarts();
    } catch (error) {
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };

  getCartById = (id: string): CartDto => {
    try {
      const cart = this.cartDao.getCartById(id);
      if (!cart) throw new NotFoundException('Ese carrito no existe..');
      return cart;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };

  createCart = (): CartDto => {
    try {
      const newCart = new CartDto(randomUUID());
      this.cartDao.createCart(newCart);
      return newCart;
    } catch (error) {
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };

  deleteCart = (id: string): CartDto[] => {
    try {
      const cart = this.getCartById(id);
      const cartsFiltered = this.cartDao.deleteCart(id);
      let allCarts = this.cartDao.getCarts();
      allCarts = cartsFiltered;
      return cartsFiltered;
    } catch (error) {
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };

  cleanCart = (id: string) => {
    try {
      let cart = this.getCartById(id);
      cart.products = [];
      cart.total = 0;
      return cart;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };
}
