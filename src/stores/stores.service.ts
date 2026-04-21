import { Injectable } from '@nestjs/common';
import { CreateStoreDto } from './dto/create-store.dto';
import { UpdateStoreDto } from './dto/update-store.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Store } from './entities/store.entity';
import { Repository } from 'typeorm';

@Injectable()
export class StoresService {
  constructor(
    @InjectRepository(Store)
    private storeRepository: Repository<Store>,
  ) {}

  async create(createStoreDto: CreateStoreDto): Promise<Store> {
    const store = this.storeRepository.create(createStoreDto);
    return await this.storeRepository.save(store);
  }

  async findAll(): Promise<Store[]> {
    return await this.storeRepository.find();
  }

  async findOne(id: number): Promise<Store | null> {
    return await this.storeRepository.findOneBy({ id });
  }

  async update(id: number, updateStoreDto: UpdateStoreDto): Promise<Store> {
    const store = await this.storeRepository.findOneBy({ id });

    if (!store) {
      throw new Error(`Store with id ${id} not found`);
    }

    store.name = updateStoreDto.name;
    store.address = updateStoreDto.address;
    store.phone = updateStoreDto.phone;
    store.email = updateStoreDto.email;

    return await this.storeRepository.save(store);
  }

  async remove(id: number): Promise<void> {
    await this.storeRepository.delete({ id });
  }
}
