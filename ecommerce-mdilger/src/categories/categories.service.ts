import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './entity/category.entity';
import data from '../data/data.json';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepo: Repository<Category>,
  ) {}

  async addCategories() {
  const existingCategories = new Set(data.map((element) => element.category));
  const existingCategoryNames =  Array.from(existingCategories);
  const uniqueCategories = existingCategoryNames.map((category) => ({name: category}));
   await this.categoryRepo.upsert(uniqueCategories, ['name']);
  return  'Se agrega una categoria';
}
  
  async getCategories() {
    return this.categoryRepo.find();
  }

  async getCategoryById(id: string): Promise<Category | null> {
    return await this.categoryRepo.findOne({ where: { id } });
  }
};


