import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity';
import { Category } from 'src/categories/entity/category.entity';
import productsData from '../data/data.json';


@Injectable()
export class ProductsService {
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
    const product = await this.productRepo.findOne({
      where: { id },
      relations: ['category'],
    });

    if (!product) throw new NotFoundException('Producto no encontrado');

    return product;
  }

  async seedProducts() {
    const result: Product[] = [];

    for (const prod of productsData) {
 
      const category = await this.categoryRepo.findOne({
        where: { name: prod.category },
      });

      if (!category) {
        console.warn(`❗ Categoría no encontrada: ${prod.category}`);
        continue;
      }

      const exists = await this.productRepo.findOne({
        where: { name: prod.name },
      });

      if (!exists) {
        const newProduct = this.productRepo.create({
          ...prod,
          category: category,
        });

        await this.productRepo.save(newProduct);
        result.push(newProduct);
      }
    }

    return result;
  }
}