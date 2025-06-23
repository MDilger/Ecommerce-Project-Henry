import { Controller, ParseUUIDPipe, Query, Req, UseGuards } from '@nestjs/common';
import {Post, Get, Param, Body } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { AuthGuard } from 'src/auth/auth.guard';
import { Roles } from 'src/decorators/roles.decorator';
import { Role } from 'src/roles/roles.enum';
import { RolesGuard } from 'src/auth/roles.guard';
import { Order } from './entities/order.entity';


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

   @ApiBearerAuth()
    @Get()
    @Roles(Role.Admin) 
    @UseGuards(AuthGuard, RolesGuard)
    @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
    @ApiQuery({ name: 'limit', required: false, type: Number, example: 5 })
    getOrders(@Query('page') page = '1', @Query('limit') limit = '5'): Promise<Order[]> {
      return this.ordersService.getOrders(+page, +limit);
    }
}

