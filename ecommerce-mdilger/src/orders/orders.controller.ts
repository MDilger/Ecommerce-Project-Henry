import { Controller, ParseUUIDPipe } from '@nestjs/common';
import {Post, Get, Param, Body } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

 @Post()
  addOrder(@Body() CreateOrderDto: CreateOrderDto) {
    const { userId, products } = CreateOrderDto;
    return this.ordersService.addOrder(userId, products);
  }

  @Get(':id')
  getOrder(@Param('id', ParseUUIDPipe) id: string) {
    return this.ordersService.getOrder(id);
  }
}

