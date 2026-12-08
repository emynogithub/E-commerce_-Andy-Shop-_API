


import { Body, Controller, Param, Post, UseGuards } from '@nestjs/common';
import { PaymentService } from './payment.service.js';
import { PaymentDTO } from './dto/payment.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';


// @UseGuards(JwtAuthGuard)
@Controller('payment')
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) 
  
  {}

  @Post(':orderId/pay')
  async makePayment(
    @Body() dto:PaymentDTO, 
    @Param('orderId')orderId: string ){

       return  await this.paymentService.processPayment(orderId, dto.method)


  }

}
