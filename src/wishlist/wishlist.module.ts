import { Module } from '@nestjs/common';
import { WishlistService } from './wishlist.service.js';
import { WishlistController } from './wishlist.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Wishlist } from './entities/wishlist.entity.js';
import { WishlistItem } from './entities/wishlist-item.entity.js';
import { ProductModule } from '../product/product.module.js';

@Module({
  imports:[TypeOrmModule.forFeature([Wishlist, WishlistItem]), ProductModule],
  controllers:[WishlistController],
  providers: [ WishlistService],
})
export class WishlistModule {}
