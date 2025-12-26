import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { InventoryService } from '../services/inventory.service';
import { Inventory } from '../entities/inventory.entity';
import { CreateInventoryDto } from 'src/DTO/create-inventory.dto';
import { UpdateInventoryDto } from 'src/DTO/update-inventory.dto';

@Controller('inventory')
export class InventoryController {
  constructor(private readonly svc: InventoryService) {}

  @Get()
  async findAll(): Promise<Inventory[]> {
    return this.svc.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: number): Promise<Inventory> {
    return this.svc.findOne(id);
  }

  @Post()
  async create(@Body() dto: CreateInventoryDto) {
    const inventory = await this.svc.create(dto);
    return {
      message: '✅ Inventory record created successfully',
      inventory,
    };
  }

  @Put(':id')
  async update(@Param('id') id: number, @Body() dto: UpdateInventoryDto) {
    const inventory = await this.svc.update(id, dto);
    return {
      message: '🔄 Inventory record updated successfully',
      inventory,
    };
  }

  @Delete(':id')
  async remove(@Param('id') id: number) {
    const inventory = await this.svc.remove(id);
    return {
      message: '🗑️ Inventory record deleted successfully',
      inventory,
    };
  }
}
