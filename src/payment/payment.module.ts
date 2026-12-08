import { Module } from '@nestjs/common';
import { PaymentService } from './payment.service.js';
import { PaymentController } from './payment.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Payment } from './entity/payment.entity.js';
import { OrderModule } from '../order/order.module.js';
import { Order } from '../order/Entity/order.entity.js';

@Module({
  imports:[TypeOrmModule.forFeature([Payment, Order]), OrderModule],
  controllers: [PaymentController],
  providers: [PaymentService],
})
export class PaymentModule {

}
