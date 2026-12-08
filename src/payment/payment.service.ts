
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Payment, PaymentStatus } from './entity/payment.entity.js';
import { Repository } from 'typeorm';
import { Order, OrderStatus } from '../order/Entity/order.entity.js';

@Injectable()
export class PaymentService {
    constructor(
    @InjectRepository(Payment)

    private PaymentsRepository: Repository<Payment>,
    
    @InjectRepository(Order)

    private  orderRepository: Repository<Order>
    ){}


    async processPayment(orderId:string, method: string){

        const order = await this.orderRepository.findOne({
            where:{id: orderId}
        })
        if(!order){
            throw new NotFoundException('Order not found!')
        };

        if(order.status !==  OrderStatus.PENDING){
            throw new BadRequestException('order cannot be paid')
        }

        const isSuccess = Math.random() > 0.1

        const Payment = this.PaymentsRepository.create({
            order,
            amount:order.total_amount,
            status:isSuccess? PaymentStatus.SUCCESS : PaymentStatus.FAILED,
            method,

        })

        await this.PaymentsRepository.save(Payment)

        if(isSuccess){
            order.status = OrderStatus.PAID

            await this.orderRepository.save(order)
        }else{

            throw new BadRequestException('payment failed. please')
        }

        return Payment;





    }
}
