import { Controller, Get, Post, Body, Param, ParseUUIDPipe, Query } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ApiQuery } from '@nestjs/swagger';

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
@ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
@ApiQuery({ name: 'limit', required: false, type: Number, example: 5 })
@Post('seeder')
  seedProducts(@Query('page') page = 1, @Query('limit') limit = 5) {
    return this.productsService.seedProducts(+page, +limit);
  }
}