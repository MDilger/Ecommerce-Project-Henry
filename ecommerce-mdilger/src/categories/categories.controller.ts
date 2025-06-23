import { Controller, Get, NotFoundException, Param} from '@nestjs/common';
import { CategoriesService } from './categories.service';

@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}


  @Get('seeder')
  addCategories() {
    return this.categoriesService.addCategories();
  }
  
  @Get()
  getCategories() {
    return this.categoriesService.getCategories();
  }
  @Get(':id')
  async getCategoryById(@Param('id') id: string) {
    const category = await this.categoriesService.getCategoryById(id);
    if (!category) {
      throw new NotFoundException(`Category with id ${id} not found`);
    }
    return category;
  }
}
