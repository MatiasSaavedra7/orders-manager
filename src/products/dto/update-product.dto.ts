import { PartialType } from '@nestjs/mapped-types';
import { CreateProductDto } from './create-product.dto';
import { Category } from 'src/categories/entities/category.entity';
import { Store } from 'src/stores/entities/store.entity';

export class UpdateProductDto extends PartialType(CreateProductDto) {
  name: string;
  description: string;
  price: number;
  isActive: boolean;
  category: Category;
  store: Store;
}
