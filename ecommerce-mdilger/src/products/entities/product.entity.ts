import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  ManyToMany,
  JoinColumn
} from 'typeorm';
import { Category } from 'src/categories/entity/category.entity';
import { OrderDetail } from 'src/orders/entities/order-detail.entity';


@Entity('products')

export class Product {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 50, unique: true })
  name: string;

  @Column({type:'text', nullable:false})
  description: string;

  @Column({type: 'decimal',  precision: 10, scale: 2, nullable: false })
  price: number;

  @Column({type:'int', nullable: false})
  stock: number;

  @Column({ type: 'text', default: 'No image'})
  imgUrl?: string;

  @ManyToOne(() => Category, (category) => category.products)
  @JoinColumn({ name: 'category_id' })
  category: Category;

  @ManyToMany(() => OrderDetail, (orderDetail) => orderDetail.products)
  orderDetails: OrderDetail[];
}