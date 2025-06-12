// import { Injectable } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
// import { Repository } from 'typeorm';
// import { OrderDetail } from './entity/order-detail.entity';

// @Injectable()
// export class OrderDetailsService {
//   constructor(
//     @InjectRepository(OrderDetail)
//     private detailRepo: Repository<OrderDetail>,
//   ) {}

//   async getAll() {
//     return this.detailRepo.find({ relations: ['products'] });
//   }

//   async getById(id: string) {
//     return this.detailRepo.findOne({ where: { id }, relations: ['products'] });
//   }
// }
