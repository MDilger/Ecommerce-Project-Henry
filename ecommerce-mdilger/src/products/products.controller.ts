import { Controller, Get, Post, Body, Param, ParseUUIDPipe } from '@nestjs/common';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  getAll() {
    return this.productsService.getProducts();
  }

  @Get(':id')
  getOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.productsService.getProductById(id);
  }
//  @Post()
// create(@Body() dto: CreateProductDto) {
//   return this.productsService.createProduct(dto);
// }
@Post('seeder')
  seedProducts() {
    return this.productsService.seedProducts();
  }
}