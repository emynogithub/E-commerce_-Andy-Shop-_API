import { Module } from '@nestjs/common';
import { CartService } from './cart.service.js';
import { CartController } from './cart.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Cart } from './Entities/cart.entity.js';
import { CartItems } from './Entities/cart-items.entity.js';
import { Product } from '../product/entity/product.entity.js';
import { ProductService } from '../product/product.service.js';
import { ProductModule } from '../product/product.module.js';

@Module({
  imports:[TypeOrmModule.forFeature([Cart,CartItems]), ProductModule],
  controllers: [CartController],
  providers: [CartService],
  exports:[CartService]
})
export class CartModule { }
