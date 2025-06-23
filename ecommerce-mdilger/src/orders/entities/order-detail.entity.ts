import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
  ManyToMany,
  JoinTable,
} from 'typeorm';
import { Order } from './order.entity';
import { Product } from '../../products/entities/product.entity';

@Entity('order_details')

export class OrderDetail {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('decimal', { precision: 10, scale: 2 })
  price: number;
  
  @Column('int')
  quantity: number;

  @OneToOne(() => Order, (order) => order.orderDetail)
  @JoinColumn({name: 'order_id'})
  order: Order;

  @ManyToMany(() => Product)
  @JoinTable({name: 'ORDER_DETAILS_PRODUCTS'})
  products: Product[];
}
