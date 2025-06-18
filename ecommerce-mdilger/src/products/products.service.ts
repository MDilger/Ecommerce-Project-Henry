import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity';
import { Category } from 'src/categories/entity/category.entity';
import data from '../data/data.json';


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

  async seedProducts(): Promise<Product[]> {
  const result: Product[] = [];

  for (const prod of data) {
    const category = await this.categoryRepo.findOne({ where: { name: prod.category } });

    if (!category) {
      console.warn(`❗ Categoría no encontrada: ${prod.category}`);
      continue; 
    }

      const newProduct = this.productRepo.create({
        name: prod.name,
        description: prod.description,
        price: prod.price,
        stock: prod.stock,
        imgUrl: prod.imgUrl,
        category: category,
      });

    await this.productRepo.upsert([newProduct], ['name']);
    const savedProduct = await this.productRepo.findOne({ where: { name: prod.name }, relations: ['category'] });
    if (savedProduct) {
      result.push(savedProduct);
    }
  }

  return result;
}
};