import { Injectable } from '@nestjs/common';
import { OrderDto } from '../dto/order-dto';

@Injectable()
export class OrderDao {
  private orders: OrderDto[] = [];

  getOrders = () => {
    return this.orders;
  };

  getOrderById = (id: string) => {
    return this.orders.filter((order) => order.id === id);
  };

  createOrder = (data: any) => {
    return this.orders.push(data);
  };
}
