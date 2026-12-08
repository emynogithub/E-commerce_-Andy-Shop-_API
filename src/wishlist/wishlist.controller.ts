import { AddWishlistItem } from './dto/add-wishlist-item.Dto.js';
import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { WishlistService } from './wishlist.service.js';
import { currentUser } from '../auth/decorators/current-user.decorator.js';
import { User } from '../user/entity/user.entity.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';

@UseGuards(JwtAuthGuard)
@Controller('Wishlist')
export class WishlistController {
  constructor(private readonly wishlistService: WishlistService) {}

  @Get()
  async getWishlist(@currentUser()user:User){
    return this.wishlistService.getWishlist(user)

  }

  @Post()
  async AddWishItem(@currentUser()user: User, @Body()addWishlistItem: AddWishlistItem){
    return this.wishlistService.addWishItems(user, addWishlistItem)
  }

}
