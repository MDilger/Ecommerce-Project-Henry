// import { Injectable } from '@nestjs/common';
// import productsData from './../data/data.json';
// import { Product } from './entities/product.entity';


// @Injectable()
// export class ProductsRepository {
//   private products: Partial<Product>[] = [];


//   constructor() {
//     this.loadProducts();
//   }

//   private loadProducts() {
//     const products = productsData.map((prod, index) => ({
//       id: `prod-${index + 1}`,
//       ...prod,
//     }));
//   }

//   findAll(): Partial<Product> {
//     return this.products;
//   }

//   findById(id: string): Partial<Product> | undefined {
//     return this.products.find(p => p.id === id);
//   }
// }
