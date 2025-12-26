import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { ProductsService } from '../services/products.service';
import { Product } from '../entities/product.entity';
import { CreateProductDto } from 'src/DTO/create-product.dto';
import { UpdateProductDto } from 'src/DTO/update-product.dto';

@Controller('products')
export class ProductsController {
  constructor(private readonly svc: ProductsService) {}

  @Get()
  async findAll(): Promise<Product[]> {
    // returns products with inventory included
    return this.svc.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: number): Promise<Product> {
    // returns single product with inventory included
    return this.svc.findOne(id);
  }

  @Post()
  async create(@Body() dto: CreateProductDto) {
    const product = await this.svc.create(dto);
    return {
      message: '✅ Product created successfully',
      product,
    };
  }

  @Post('bulk')
  async createBulk(@Body() dtos: CreateProductDto[]) {
    const products = await this.svc.createBulk(dtos);
    return { message: '✅ Products created successfully', products };
  }

  @Put(':id')
  async update(@Param('id') id: number, @Body() dto: UpdateProductDto) {
    const product = await this.svc.update(id, dto);
    return { message: '🔄 Product updated successfully', product };
  }

  @Delete(':id')
  async remove(@Param('id') id: number) {
    const product = await this.svc.remove(id);
    return {
      message: '🗑️ Product deleted successfully',
      product,
    };
  }
}
