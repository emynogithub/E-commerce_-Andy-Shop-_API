import { Body, Controller, Post , Get} from '@nestjs/common';
import { OrderService } from './order.service.js';
import { currentUser } from '../auth/decorators/current-user.decorator.js';
import { CheckoutDto } from './dto/checkout.dto.js';
import { User } from '../user/entity/user.entity.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { UseGuards } from '@nestjs/common';


@UseGuards(JwtAuthGuard)
@Controller('order')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}


  @Post()
  async checkout(@currentUser()user: User, @Body()checkout: CheckoutDto){
    return await this.orderService.checkout(user, checkout)
  }
  
  @Get('allOrders')
  async findAllOrders(){
    return await this.orderService.findCustomerOrders()
  }

  @Get()
  async getMyOrder(@currentUser()user:User){
    return await this.orderService.findMyOrder(user)
  }
}
