import { UserModule } from './../user/user.module.js';
import { Module } from '@nestjs/common';
import { ReviewsService } from './reviews.service.js';
import { ReviewsController } from './reviews.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Review } from './Entity/review.entity.js';
import { Order } from '../order/Entity/order.entity.js';
import { ProductModule } from '../product/product.module.js';

@Module({
  imports:[TypeOrmModule.forFeature([Review,Order]), ProductModule,UserModule],
  controllers: [ReviewsController],
  providers: [ReviewsService],
})
export class ReviewsModule {}
