import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity';
import { Category } from 'src/categories/entity/category.entity';
import { CreateProductDto } from './dto/create-product.dto';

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

  async createProduct(dto: CreateProductDto): Promise<Product> {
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

    
    const productWithCategory = await this.productRepo.findOne({
      where: { id: saved.id },
      relations: ['category'],
    });

    return productWithCategory!;
  }
}


// import { Injectable, NotFoundException } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
// import { Repository } from 'typeorm';
// import { Product } from './entities/product.entity';
// import { ProductsRepository } from './products.repository';

// @Injectable()
// export class ProductsService {
//   constructor(private readonly productsRepository: ProductsRepository) {}

//   getProducts() {
//     return this.productsRepository.getProducts();
//   }

//   getProductById(id: string) {
//     return this.productsRepository.getProductById(id);
//   }

//   createProduct(data: Partial<Product>) {
//     return this.productsRepository.createProductService(data);
//   }

// }

// @Injectable()
// export class ProductsService {
//   constructor(
//     @InjectRepository(Product)
//     private productRepo: Repository<Product>,

//     @InjectRepository(Category)
//     private categoryRepo: Repository<Category>,
//   ) {}

//   async getProducts(): Promise<Product[]> {
//     return this.productRepo.find({ relations: ['category'] });
//   }

//   async getProductById(id: string): Promise<Product> {
//     const product = await this.productRepo.findOne({ where: { id }, relations: ['category'] });
//     if (!product) throw new NotFoundException('Producto no encontrado');
//     return product;
//   }

//   async createProduct(data: Partial<Product>): Promise<Product> {
//     if (!data.category || !('id' in data.category)) {
//   throw new NotFoundException('Categoría no proporcionada o mal formada');
// }
//     const category = await this.categoryRepo.findOne({ where: { id: data.category['id'] } });
//     if (!category) {
//   throw new NotFoundException('Categoría no encontrada');
// }
  
//     const newProduct = this.productRepo.create({ ...data, category });
//     return this.productRepo.save(newProduct);
//   }

//   async seedProducts(data: Partial<Product>[]): Promise<Product[]> {
//   const savedProducts: Product[] = [];

//   for (const item of data) {
//     const exists = await this.productRepo.findOne({ where: { name: item.name } });
//     if (exists) continue;

//     const category = await this.categoryRepo.findOne({ where: { name: item.category as any } });
//     if (!category) continue;

//     const newProduct = this.productRepo.create({ ...item, category });
//     const saved = await this.productRepo.save(newProduct);
//     savedProducts.push(saved);
//   }

//   return savedProducts;
// }
// }