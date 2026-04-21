import { Category } from "src/categories/entities/category.entity";
import { Store } from "src/stores/entities/store.entity";

export class CreateProductDto {
  name: string;
  description: string;
  price: number;
  isActive: boolean;
  category: Category;
  store: Store;
}
