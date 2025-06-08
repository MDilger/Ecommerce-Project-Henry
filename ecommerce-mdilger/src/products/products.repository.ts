import {Injectable } from "@nestjs/common";
import { Product } from "./entities/product.entity";


@Injectable()
export class ProductsRepository {
    products: Product[] = [
  {
    id: 1,
    name: "Smartphone X",
    description: "Último modelo con pantalla OLED",
    price: 999.99,
    stock: 2,
    imgUrl: "https://example.com/images/smartphone-x.jpg"
  },
  {
    id: 2,
    name: "Laptop Pro",
    description: "Laptop potente para profesionales",
    price: 1499.50,
    stock: 4,
    imgUrl: "https://example.com/images/laptop-pro.jpg"
  },
  {
    id: 3,
    name: "Auriculares Bluetooth",
    description: "Auriculares inalámbricos con cancelación de ruido",
    price: 199.99,
    stock: 6,
    imgUrl: "https://example.com/images/auriculares.jpg"
  }
  ];
private idCounter = 1;

 getProducts(page = 1, limit = 5): Product[] {
    const start = (page - 1) * limit;
    return this.products.slice(start, start + limit);
  }

  getProductById(id: number): Product | undefined {
    return this.products.find((p) => p.id === id);
  }

  createProduct(data: Omit<Product, 'id'>): number {
    const newProduct: Product = { id: this.idCounter++, ...data };
    this.products.push(newProduct);
    return newProduct.id;
  }

  updateProduct(id: number, data: Partial<Omit<Product, 'id'>>): number | null {
    const index = this.products.findIndex((p) => p.id === id);
    if (index === -1) return null;
    this.products[index] = { ...this.products[index], ...data };
    return id;
  }

  deleteProduct(id: number): number | null {
    const index = this.products.findIndex((p) => p.id === id);
    if (index === -1) return null;
    this.products.splice(index, 1);
    return id;
  }
}