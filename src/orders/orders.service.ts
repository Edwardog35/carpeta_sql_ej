import {
  BadRequestException,
  HttpException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { OrderDto } from './dto/order-dto';
import { CreateOrderDto } from './dto/create-order.dto';
import { UsersService } from 'src/users/users.service';
import { OrderDao } from './dao/order.dao';

@Injectable()
export class OrdersService {
  constructor(
    private readonly usersService: UsersService,
    private readonly orderDao: OrderDao,
  ) {}

  getOrders = (cid?: string, uid?: string, pid?: string): OrderDto[] => {
    try {
      const user = uid && this.usersService.getUserById(uid);
      const userModify = { ...user };
      const orders =
        cid && uid && pid
          ? this.orderDao
              .getOrders()
              .filter(
                (order) =>
                  order.cartId === cid &&
                  order.cartId === userModify?.cart?.id &&
                  order.products.some((product) => product.id === pid),
              )
          : cid && uid
            ? this.orderDao
                .getOrders()
                .filter(
                  (order) =>
                    order.cartId === cid &&
                    order.cartId === userModify?.cart?.id,
                )
            : cid && pid
              ? this.orderDao
                  .getOrders()
                  .filter(
                    (order) =>
                      order.cartId === cid &&
                      order.products.some((product) => product.id === pid),
                  )
              : uid && pid
                ? this.orderDao
                    .getOrders()
                    .filter(
                      (order) =>
                        order.cartId === userModify?.cart?.id &&
                        order.products.some((product) => product.id === pid),
                    )
                : cid
                  ? this.orderDao
                      .getOrders()
                      .filter((order) => order.cartId === cid)
                  : uid
                    ? this.orderDao
                        .getOrders()
                        .filter(
                          (order) => order.cartId === userModify?.cart?.id,
                        )
                    : pid
                      ? this.orderDao
                          .getOrders()
                          .filter((order) =>
                            order.products.some(
                              (product) => product.id === pid,
                            ),
                          )
                      : this.orderDao.getOrders();
      return orders;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };

  getOrderById = (id: string) => {
    try {
      const order = this.orderDao.getOrderById(id);
      return order;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };

  createOrder = (createOrderDto: CreateOrderDto): OrderDto => {
    try {
      if (createOrderDto.products.length === 0)
        throw new BadRequestException('El carrito esta vacio..');
      const newOrder: OrderDto = new OrderDto(
        createOrderDto.cartId,
        createOrderDto.products,
        createOrderDto.total,
      );
      this.orderDao.createOrder(newOrder);
      return newOrder;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };
}
