import { Controller, ParseUUIDPipe, Req, UseGuards } from '@nestjs/common';
import {Post, Get, Param, Body } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from 'src/auth/auth.guard';
import { User } from 'src/users/entities/users.entity';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

@ApiBearerAuth()
 @Post()
 @UseGuards(AuthGuard)
  addOrder(@Body() CreateOrderDto: CreateOrderDto) {
    const { userId, products } = CreateOrderDto;
    return this.ordersService.addOrder(userId, products);
  }

  @ApiBearerAuth()
  @Get(':id')
  @UseGuards(AuthGuard)
  getOrder(@Param('id', ParseUUIDPipe) id: string,
  @Req() req: Request) {
  const { user } = req as Request & { user: { id: string; isAdmin: boolean } };
    return this.ordersService.getOrder(id, user);
  }
}

