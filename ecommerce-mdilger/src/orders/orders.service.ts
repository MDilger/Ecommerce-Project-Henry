import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './entities/order.entity';
import { User } from '../users/entities/users.entity';
import { Product } from '../products/entities/product.entity';
import { OrderDetail } from '../order-details/entity/order-detail.entity';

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

  const productIds = products.map(p => p.id);
  const productEntities = await this.productRepo.find({
    where: productIds.map(id => ({ id })),
  });

  const availableProducts = productEntities.filter(p => p.stock > 0);
  if (availableProducts.length === 0) {
    throw new NotFoundException('No hay productos disponibles');
  }

  const total = availableProducts.reduce((sum, prod) => sum + Number(prod.price), 0);

  for (const product of availableProducts) {
    product.stock -= 1;
    await this.productRepo.save(product);
  }

  const detail = this.detailRepo.create({
    price: total,
    products: availableProducts,
  });
  await this.detailRepo.save(detail);

  const order = this.orderRepo.create({ user, orderDetail: detail });
  await this.orderRepo.save(order);

  const fullOrder = await this.orderRepo.findOne({
    where: { id: order.id },
    relations: ['userid', 'orderDetail', 'orderDetail.products'],
  });

  return fullOrder!;
}

async getOrder(id: string) {
  const order: Order |null = await this.orderRepo.findOne({
    where: {id},
    relations: { orderDetail: {products: true,},
  },
  });
  
  if (!order){
    throw new NotFoundException('Orden no encontrada');
  }
  return order;
}
}
