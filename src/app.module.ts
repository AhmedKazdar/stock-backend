import { Module } from '@nestjs/common';
import { ProductsModule } from './modules/products/products.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { In } from 'typeorm';
import { InventoryModule } from './modules/inventory/inventory.module';

// src/app.module.ts
@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'stock_management.db',
      entities: [__dirname + '/entities/*.entity{.ts,.js}'],
      synchronize: true,
    }),
    ProductsModule,
    InventoryModule,
  ],
})
export class AppModule {}
