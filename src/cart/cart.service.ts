import { ProductService } from './../product/product.service.js';
import { Product } from './../product/entity/product.entity.js';
import { AddCartItemDto } from './dto/add-cartitems.dto.js';
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cart } from './Entities/cart.entity.js';
import { CartItems } from './Entities/cart-items.entity.js';
import { User } from '../user/entity/user.entity.js';
import { UpdateItemDto } from './dto/update.cartitems.dto.js';


@Injectable()
export class CartService {
    constructor(
    @InjectRepository(Cart)
    private readonly cartRepository: Repository<Cart>,

    @InjectRepository(CartItems)
    private readonly cartitemsRepository: Repository<CartItems>,

    private readonly productService: ProductService
    ){}


    async getCart(user: User){
        let cart = await this.cartRepository.findOne({
            where:{
                user:{id: user.id}
            },
            relations:{items: true}
        })

        if(!cart){
            cart = this.cartRepository.create({user});
            cart =await this.cartRepository.save(cart)
            cart.items = [];
        }

        return cart;
    }

    async addItems(user: User, addCartItemDto: AddCartItemDto){
        const cart = await this.getCart(user)

        const product = await this.productService.findById(addCartItemDto.product_id)

        if(product.stock_quantity < addCartItemDto.quantity){
            throw new BadRequestException('Not enough stock avaliable')
        }

        let cartItem = cart.items.find((item)=>item.Product.id == product.id)

        if(cartItem){
            cartItem.quantity += addCartItemDto.quantity;
            if(cartItem.quantity > product.stock_quantity){
                throw new BadRequestException('Total quantity exceeds avaliable stock')
            }
            await this.cartRepository.save(cartItem)
        }else{
            cartItem = this.cartitemsRepository.create({
                cart,
                Product: product,
                quantity: addCartItemDto.quantity
            })

            await this.cartitemsRepository.save(cartItem)
        }

        // return cartItem;

        return this.getCart(user)
    }

    async updateItem(user: User, item_id: string, updatedField:UpdateItemDto){
        const cartItems = await this.cartitemsRepository.findOne({
            where:{ id: item_id, cart: {user:{id:user.id}}},
            relations:{cart: true}
        })

        if(!cartItems){
            throw new NotFoundException('cartitem not found')
        }

        if(updatedField.quantity  > cartItems.Product.stock_quantity){
            throw new BadRequestException('not enough stock!')

        }

        cartItems.quantity = updatedField.quantity;

        await this.cartitemsRepository.save(cartItems)

        return this.getCart(user)
    }

    async removeItem(user: User, item_id:string){
        const cartItems = await this.cartitemsRepository.findOne({
            where:{
                id: item_id,
                cart:{
                    user:{id: user.id}
                }
            }
        })
        if(!cartItems){
            throw new NotFoundException('Not found!')
        }

        await this.cartitemsRepository.remove(cartItems)
        return this.getCart(user)
    }


    async clearCart(user: User){
        let cart = await this.cartRepository.findOne({
            where:{
                user:{id: user.id}
            }
        })

        if(!cart){
            throw new NotFoundException('Cart not found!')
        }

        cart.items = []

        await this.cartRepository.save(cart)

        return cart;


    }


    
}
