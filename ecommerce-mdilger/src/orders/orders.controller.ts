import { Controller, ParseUUIDPipe } from '@nestjs/common';
import {Post, Get, Param, Body } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

 @Post()
  addOrder(@Body() body: any) {
    const { userId, product } = body;
    return this.ordersService.addOrder(userId, product);
  }

  @Get(':id')
  getOrder(@Param('id', ParseUUIDPipe) id: string) {
    return this.ordersService.getOrder(id);
  }
}

