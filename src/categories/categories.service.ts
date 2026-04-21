import { Injectable } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { Category } from './entities/category.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private categoryRepository: Repository<Category>,
  ) {}

  async create(createCategoryDto: CreateCategoryDto): Promise<Category> {
    const { storeId, ...categoryData } = createCategoryDto;
    const category = this.categoryRepository.create({
      ...categoryData,
      store: { id: storeId },
    });
    return await this.categoryRepository.save(category);
  }

  async findAll(): Promise<Category[]> {
    // return await this.categoryRepository.find({
    //   relations: {
    //     store: true,
    //     products: true,
    //   },
    // });
    return await this.categoryRepository.find();
  }

  async findOne(id: number): Promise<Category> {
    const category = await this.categoryRepository.findOneBy({ id });

    if (category === null) {
      throw new Error(`Category with id ${id} not found`);
    }

    return category;
  }

  async update(
    id: number,
    updateCategoryDto: UpdateCategoryDto,
  ): Promise<Category> {
    const category = await this.categoryRepository.findOneBy({ id });

    if (category === null) {
      throw new Error(`Category with id ${id} not found`);
    }

    category.name = updateCategoryDto.name;
    category.description = updateCategoryDto.description;

    await this.categoryRepository.save(category);

    return category;
  }

  async remove(id: number): Promise<string> {
    const category = await this.categoryRepository.findOneBy({ id });

    if (category === null) {
      throw new Error(`Category with id ${id} not found`);
    }

    await this.categoryRepository.delete({ id });

    return `Category with id ${id} has been deleted`;
  }
}
