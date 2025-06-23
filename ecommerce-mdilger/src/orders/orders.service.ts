import { Injectable, NotFoundException, InternalServerErrorException, BadRequestException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './entities/order.entity';
import { User } from '../users/entities/users.entity';
import { Product } from '../products/entities/product.entity';
import { OrderDetail } from './entities/order-detail.entity';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order) private orderRepo: Repository<Order>,
    @InjectRepository(User) private userRepo: Repository<User>,
    @InjectRepository(Product) private productRepo: Repository<Product>,
    @InjectRepository(OrderDetail) private detailRepo: Repository<OrderDetail>,
  ) {}
async addOrder(userId: string, products: Partial<Product>[]): Promise<Order> {
  const user = await this.userRepo.findOne({ where: { id: userId } });
  if (!user) throw new NotFoundException('Usuario no encontrado');


  const quantityMap = new Map<string, number>();
  for (const product of products) {
    if (!product.id) continue;
    quantityMap.set(product.id, (quantityMap.get(product.id) || 0) + 1);
  }


  const productIds = [...quantityMap.keys()];
  const dbProducts = await this.productRepo.find({
    where: productIds.map(id => ({ id })),
  });

  if (dbProducts.length === 0) {
    throw new NotFoundException('No se encontraron los productos');
  }


  let totalPrice = 0;
  let totalQuantity = 0;
  const updatedProducts: Product[] = [];

  for (const product of dbProducts) {
    const quantity = quantityMap.get(product.id) ?? 0;

    if (product.stock < quantity) {
      throw new BadRequestException(`Stock insuficiente para ${product.name}`);
    }

    product.stock -= quantity;
    totalPrice += Number(product.price) * quantity;
    totalQuantity += quantity;

    updatedProducts.push(product);
    await this.productRepo.save(product);
  }

 
  const orderDetail = this.detailRepo.create({
    price: parseFloat(totalPrice.toFixed(2)),
    quantity: totalQuantity,
    products: updatedProducts,
  });
  await this.detailRepo.save(orderDetail);


  const order = this.orderRepo.create({
    user,
    orderDetail,
    date: new Date(),
  });
  await this.orderRepo.save(order);


  const fullOrder = await this.orderRepo.findOne({
    where: { id: order.id },
    relations: ['user', 'orderDetail', 'orderDetail.products'],
  });

  if (!fullOrder) throw new InternalServerErrorException('No se pudo recuperar la orden');

  return fullOrder;
}

async getOrder(orderId: string, user: { id: string; isAdmin: boolean }) {
  const order: Order |null = await this.orderRepo.findOne({
    where: {id: orderId},
    // 
    relations: ['user', 'orderDetail', 'orderDetail.products'],
  });
  
  if (!order) throw new NotFoundException('Orden no encontrada');
   if (order.user.id !== user.id && !user.isAdmin) {
    throw new ForbiddenException('No tiene permiso para ver esta orden');
  }

  return order;
}
async getOrders(page = 1, limit = 5): Promise<Order[]> {
    const skip = (page - 1) * limit;
    return this.orderRepo.find({
      skip,
      take: limit,
      relations: ['user','orderDetail'],
    });
  }
}
