import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './entity/category.entity';
import { CreateCategoryDto } from './dto/categories.dto';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepo: Repository<Category>,
  ) {}

  async getCategories() {
    return this.categoryRepo.find();
  }

  async addCategories(data: CreateCategoryDto[]) {
  const result: Category[] = [];


  for (const item of data) {
    const exists = await this.categoryRepo.findOne({ where: { name: item.name } });
    if (!exists) {
      const newCategory = this.categoryRepo.create(item);
      await this.categoryRepo.save(newCategory);
      result.push(newCategory);
    }
  }

  return result;
}
}
