import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from '../entities/product.entity';
import { Inventory } from '../entities/inventory.entity';
import { CreateProductDto } from 'src/DTO/create-product.dto';
@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product) private readonly repo: Repository<Product>,
    @InjectRepository(Inventory)
    private readonly inventoryRepo: Repository<Inventory>,
  ) {}

  findAll(): Promise<Product[]> {
    return this.repo.find({ relations: ['inventory'] });
  }

  async findOne(id: number): Promise<Product> {
    const product = await this.repo.findOne({
      where: { id },
      relations: ['inventory'],
    });
    if (!product) {
      throw new NotFoundException(`Product with id ${id} not found`);
    }
    return product;
  }

  async create(dto: Partial<Product>): Promise<Product> {
    // Always enforce currency = TND
    const product = this.repo.create({
      ...dto,
      currency: 'TND',
    });
    const savedProduct = await this.repo.save(product);

    // 🔄 Auto‑initialize inventory with quantity = 0
    const inventory = this.inventoryRepo.create({
      product: savedProduct,
      quantity: 0,
    });
    await this.inventoryRepo.save(inventory);

    return savedProduct;
  }

  async createBulk(dtos: CreateProductDto[]): Promise<Product[]> {
    const products = this.repo.create(
      dtos.map((dto) => ({ ...dto, currency: 'TND' })),
    );
    const savedProducts = await this.repo.save(products);

    // 🔄 Auto‑initialize inventory for each product
    const inventories = savedProducts.map((product) =>
      this.inventoryRepo.create({ product, quantity: 0 }),
    );
    await this.inventoryRepo.save(inventories);

    return savedProducts;
  }

  async update(id: number, dto: Partial<Product>): Promise<Product> {
    // Prevent currency override, always keep TND
    await this.repo.update(id, { ...dto, currency: 'TND' });
    return this.findOne(id);
  }

  async remove(id: number): Promise<Product> {
    const product = await this.findOne(id);
    await this.repo.delete(id);
    return product;
  }
}
