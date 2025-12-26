import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Inventory } from '../entities/inventory.entity';
import { Product } from '../entities/product.entity';
import { CreateInventoryDto } from 'src/DTO/create-inventory.dto';
import { UpdateInventoryDto } from 'src/DTO/update-inventory.dto';

@Injectable()
export class InventoryService {
  constructor(
    @InjectRepository(Inventory) private readonly repo: Repository<Inventory>,
    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>,
  ) {}

  findAll(): Promise<Inventory[]> {
    return this.repo.find();
  }

  async findOne(id: number): Promise<Inventory> {
    const inventory = await this.repo.findOne({ where: { id } });
    if (!inventory) {
      throw new NotFoundException(`Inventory with id ${id} not found`);
    }
    return inventory;
  }

  async create(dto: CreateInventoryDto): Promise<Inventory> {
    const product = await this.productRepo.findOne({
      where: { id: dto.productId },
    });
    if (!product) {
      throw new NotFoundException(`Product with id ${dto.productId} not found`);
    }

    const inventory = this.repo.create({
      quantity: dto.quantity,
      product,
    });
    return this.repo.save(inventory);
  }

  async update(id: number, dto: UpdateInventoryDto): Promise<Inventory> {
    const inventory = await this.findOne(id);
    Object.assign(inventory, dto);
    return this.repo.save(inventory);
  }

  async remove(id: number): Promise<Inventory> {
    const inventory = await this.findOne(id);
    await this.repo.delete(id);
    return inventory;
  }
}
