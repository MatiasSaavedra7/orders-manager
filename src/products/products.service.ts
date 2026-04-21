import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private productRepository: Repository<Product>
  ) {}
  
  async create(createProductDto: CreateProductDto): Promise<Product> {
    const product = this.productRepository.create(createProductDto);
    return await this.productRepository.save(product);
  }

  async findAll(): Promise<Product[]> {
    return await this.productRepository.find({
      relations: ['category', 'store'],
      select: {
        id: true,
        name: true,
        description: true,
        price: true,
        isActive: true,
        category: {
          id: true,
          name: true,
        },
        store: {
          id: true,
          name: true,
          address: true,
          // phone: true,
          // email: true,
        },
      },
    });
  }

  async findOne(id: number): Promise<Product> {
    const product = await this.productRepository.findOneBy({ id });

    if (product === null) {
      throw new NotFoundException(`Product with id ${id} not found. Exception personalizada`);
    }

    return product;    
  }

  async update(id: number, updateProductDto: UpdateProductDto): Promise<Product> {
    const product = await this.productRepository.findOneBy({ id });

    if (product === null) {
      throw new Error(`Product with id ${id} not found`);
    }

    product.name = updateProductDto.name;
    product.description = updateProductDto.description;
    product.price = updateProductDto.price;
    product.isActive = updateProductDto.isActive;
    product.category = updateProductDto.category;
    product.store = updateProductDto.store;

    return await this.productRepository.save(product);
  }

  async remove(id: number): Promise<void> {
    const product = await this.productRepository.findOneBy({ id });

    if (product === null) {
      throw new Error(`Product with id ${id} not found`);
    }

    await this.productRepository.remove(product);
  }
}
