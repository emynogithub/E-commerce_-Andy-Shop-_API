import { AddCartItemDto } from './dto/add-cartitems.dto.js';
import { Body, Controller, Post , Param, Patch, UseGuards} from '@nestjs/common';
import { CartService } from './cart.service.js';
import { User } from '../user/entity/user.entity.js';
import { currentUser } from '../auth/decorators/current-user.decorator.js';
import { UpdateItemDto } from './dto/update.cartitems.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';


@UseGuards(JwtAuthGuard)
@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Post()
  async getCart(@currentUser()user: User){
    return await this.cartService.getCart(user)

  }

  @Post('/addItems')
  async addCartItem(@currentUser()user:User, @Body()addCartItem: AddCartItemDto){
    return await this.cartService.addItems(user, addCartItem)

  }

  @Patch(':itemId')
  async updateItem(
    @currentUser()user: User,
    @Param('itemId')item_id: string,
    @Body()updateField: UpdateItemDto){
    return await this.cartService.updateItem(user,item_id, updateField)

  }
}
