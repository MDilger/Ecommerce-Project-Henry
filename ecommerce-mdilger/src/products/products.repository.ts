import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateProductDto } from './dto/create-product.dto';
import { Category } from 'src/categories/entity/category.entity';

@Injectable()
export class ProductsRepository {
  constructor(
    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>,

    @InjectRepository(Category)
    private readonly categoryRepo: Repository<Category>,
  ) {}

  async getProducts(): Promise<Product[]> {
    return this.productRepo.find({ relations: ['category'] });
  }

  async getProductById(id: string): Promise<Product> {
    const product = await this.productRepo.findOne({ where: { id }, relations: ['category'] });
    if (!product) throw new NotFoundException('Producto no encontrado');
    return product;
  }

    async createProductService(dto: CreateProductDto): Promise<Product> {
    const category = await this.categoryRepo.findOne({
      where: { id: dto.categoryId },
    });

    if (!category) {
      throw new NotFoundException('Categoría no encontrada');
    }

    const newProduct = this.productRepo.create({
      name: dto.name,
      price: dto.price,
      description: dto.description,
      category,
    });

    const saved = await this.productRepo.save(newProduct);

    // Recargar el producto con la categoría (para asegurar que venga completa)
    const productWithCategory = await this.productRepo.findOne({
      where: { id: saved.id },
      relations: ['category'],
    });

    return productWithCategory!;
  }
}
  




// import {Injectable } from "@nestjs/common";
// import { Product } from "./entities/product.entity";


// @Injectable()
// export class ProductsRepository {
//     products: Product[] = [
//   {
//     id: 1,
//     name: "Smartphone X",
//     description: "Último modelo con pantalla OLED",
//     price: 999.99,
//     stock: 2,
//     imgUrl: "https://example.com/images/smartphone-x.jpg"
//   },
//   {
//     id: 2,
//     name: "Laptop Pro",
//     description: "Laptop potente para profesionales",
//     price: 1499.50,
//     stock: 4,
//     imgUrl: "https://example.com/images/laptop-pro.jpg"
//   },
//   {
//     id: 3,
//     name: "Auriculares Bluetooth",
//     description: "Auriculares inalámbricos con cancelación de ruido",
//     price: 199.99,
//     stock: 6,
//     imgUrl: "https://example.com/images/auriculares.jpg"
//   }
//   ];
// private idCounter = 1;

//  getProducts(page = 1, limit = 5): Product[] {
//     const start = (page - 1) * limit;
//     return this.products.slice(start, start + limit);
//   }

//   getProductById(id: number): Product | undefined {
//     return this.products.find((p) => p.id === id);
//   }

//   createProduct(data: Omit<Product, 'id'>): number {
//     const newProduct: Product = { id: this.idCounter++, ...data };
//     this.products.push(newProduct);
//     return newProduct.id;
//   }

//   updateProduct(id: number, data: Partial<Omit<Product, 'id'>>): number | null {
//     const index = this.products.findIndex((p) => p.id === id);
//     if (index === -1) return null;
//     this.products[index] = { ...this.products[index], ...data };
//     return id;
//   }

//   deleteProduct(id: number): number | null {
//     const index = this.products.findIndex((p) => p.id === id);
//     if (index === -1) return null;
//     this.products.splice(index, 1);
//     return id;
//   }
// }