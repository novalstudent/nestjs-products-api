import { Injectable, NotFoundException } from '@nestjs/common';

import type { CreateProductDto } from './dto/create-product.dto';
import type { UpdateProductDto } from './dto/update-product.dto';
import type { Product } from './interfaces/product.interface';

@Injectable()
export class ProductsService {
  private readonly products: Product[] = [
    {
      id: 1,
      name: 'Laptop',
      price: 10_000_000,
      category: 'Elektronik',
      stock: 10,
      isAvailable: true,
      createdAt: new Date(),
    },
    {
      id: 2,
      name: 'Mouse',
      price: 150_000,
      category: 'Aksesoris',
      stock: 50,
      isAvailable: true,
      createdAt: new Date(),
    },
    {
      id: 3,
      name: 'Keyboard',
      price: 300_000,
      category: 'Aksesoris',
      stock: 30,
      isAvailable: true,
      createdAt: new Date(),
    },
    {
      id: 4,
      name: 'Monitor',
      price: 2_500_000,
      category: 'Elektronik',
      stock: 15,
      isAvailable: true,
      createdAt: new Date(),
    },
    {
      id: 5,
      name: 'Headset',
      price: 500_000,
      category: 'Audio',
      stock: 25,
      isAvailable: false,
      createdAt: new Date(),
    },
  ];

  findAll(): Product[] {
    return this.products;
  }

  findOne(id: number): Product {
    const product = this.products.find((item) => item.id === id);

    if (!product) {
      throw new NotFoundException(`Produk dengan ID ${id} tidak ditemukan`);
    }

    return product;
  }

  findByCategory(category: string): Product[] {
    const normalizedCategory = category.trim().toLowerCase();

    return this.products.filter(
      (product) => product.category.toLowerCase() === normalizedCategory,
    );
  }

  findAvailable(): Product[] {
    return this.products.filter(
      (product) => product.stock > 0 && product.isAvailable,
    );
  }

  create(createProductDto: CreateProductDto): Product {
    const newProduct: Product = {
      id: this.generateNextId(),
      name: createProductDto.name,
      price: createProductDto.price,
      category: createProductDto.category,
      stock: createProductDto.stock,
      isAvailable: createProductDto.isAvailable,
      createdAt: new Date(),
    };

    this.products.push(newProduct);

    return newProduct;
  }

  update(id: number, updateProductDto: UpdateProductDto): Product {
    const existingProduct = this.findOne(id);

    if (updateProductDto.name !== undefined) {
      existingProduct.name = updateProductDto.name;
    }

    if (updateProductDto.price !== undefined) {
      existingProduct.price = updateProductDto.price;
    }

    if (updateProductDto.category !== undefined) {
      existingProduct.category = updateProductDto.category;
    }

    if (updateProductDto.stock !== undefined) {
      existingProduct.stock = updateProductDto.stock;
    }

    if (updateProductDto.isAvailable !== undefined) {
      existingProduct.isAvailable = updateProductDto.isAvailable;
    }

    return existingProduct;
  }

  remove(id: number): Product {
    const productIndex = this.products.findIndex(
      (product) => product.id === id,
    );

    if (productIndex === -1) {
      throw new NotFoundException(`Produk dengan ID ${id} tidak ditemukan`);
    }

    const deletedProduct = this.products[productIndex];

    if (!deletedProduct) {
      throw new NotFoundException(`Produk dengan ID ${id} tidak ditemukan`);
    }

    this.products.splice(productIndex, 1);

    return deletedProduct;
  }

  private generateNextId(): number {
    if (this.products.length === 0) {
      return 1;
    }

    return Math.max(...this.products.map((product) => product.id)) + 1;
  }
}
