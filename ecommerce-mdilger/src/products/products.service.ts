import { Injectable } from '@nestjs/common';
import { ProductsRepository } from './products.repository';
import { Product } from './entities/product.entity';

@Injectable()
export class ProductsService {
constructor (private readonly productsRepository: ProductsRepository) {}
getProducts(): Product [] {
  return this.productsRepository.getProducts()
}

}
