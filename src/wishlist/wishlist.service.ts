import { Product } from './../product/entity/product.entity.js';
import { AddWishlistItem } from './dto/add-wishlist-item.Dto.js';
import { ProductService } from './../product/product.service.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Injectable } from '@nestjs/common';
import { Wishlist } from './entities/wishlist.entity.js';
import { Repository, Relation } from 'typeorm';
import { WishlistItem } from './entities/wishlist-item.entity.js';
import { User } from '../user/entity/user.entity.js';

@Injectable()
export class WishlistService {
    constructor(
        @InjectRepository(Wishlist)
        private readonly  wishlistRepository: Repository<Wishlist>,

        @InjectRepository(WishlistItem)
        private readonly wishlistItemRepository: Repository<WishlistItem>,

        private readonly productService: ProductService

    ){}


    async getWishlist(user: User){
        
        let wishList =  await this.wishlistRepository.findOne({
            where:{
                user:{
                    id:user.id
                },
                // Relations:{items:true}
            }
        })

        if(!wishList){
            wishList =   this.wishlistRepository.create({
                user:user
            })

            wishList = await this.wishlistRepository.save(wishList)

            wishList.items = []
        }

        return wishList;

    }


    async addWishItems(user:User, addWishlistItem: AddWishlistItem){
        const  wishlist = await this.getWishlist(user)

        const product = await this.productService.findById(addWishlistItem.product_id)

        const  item =  this.wishlistItemRepository.create({
            wishlist,
            product
        })

        await this.wishlistItemRepository.save(item)

        return  wishlist;

    }


       
      
}
