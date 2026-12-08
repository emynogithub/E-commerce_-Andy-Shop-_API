
import { Module } from '@nestjs/common';
import { OrderService } from './order.service.js';
import { OrderController } from './order.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Order } from './Entity/order.entity.js';
import { CartModule } from '../cart/cart.module.js';
import { OrderItem } from './Entity/order-item.entity.js';

@Module({
  imports:[TypeOrmModule.forFeature([Order, OrderItem]), CartModule] ,
  controllers: [OrderController],
  providers: [OrderService],
  exports:[OrderService]
})
export class OrderModule {}
