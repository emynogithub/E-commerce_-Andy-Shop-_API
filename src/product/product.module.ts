import { Module } from '@nestjs/common';
import { ProductService } from './product.service.js';
import { ProductController } from './product.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './entity/product.entity.js';
import { StoresModule } from '../stores/stores.module.js';
import { CategoriesModule } from '../categories/categories.module.js';

@Module({
  imports:[TypeOrmModule.forFeature([Product]), StoresModule, CategoriesModule],
  controllers: [ProductController],
  providers: [ProductService],
  exports:[ProductService]
})
export class ProductModule {} 
