import { Controller } from '@nestjs/common';
import {Post, Get, Param, Body } from '@nestjs/common';
import { OrdersService } from './orders.service';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  addOrder(@Body() orderDto: any) {
    return this.ordersService.addOrder(orderDto);
  }

  @Get(':id')
  getOrder(@Param('id') id: number) {
    return this.ordersService.getOrder(id);
  }
}

