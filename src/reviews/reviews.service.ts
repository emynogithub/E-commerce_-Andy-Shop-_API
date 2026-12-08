
import { UserService } from './../user/user.service.js';
import { OrderService } from './../order/order.service.js';
import { ProductService } from './../product/product.service.js';
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Review } from './Entity/review.entity.js';
import { Repository } from 'typeorm';
import { Order, OrderStatus } from '../order/Entity/order.entity.js';
import { ReviewDto } from './dto/review.dto.js';
import { User } from '../user/entity/user.entity.js';

@Injectable()
export class ReviewsService {
    constructor(
        @InjectRepository(Review)
        private readonly reviewRepository: Repository<Review>,

        private productService: ProductService,

        @InjectRepository(Order)
        private orderRepository: Repository<Order>,

        private userService: UserService
    ){}


    async makeReview(productId:string, user:User, dto:ReviewDto){
        const product = await this.productService.findById(productId)
        

        const findUser = await this.userService.findById(user.id)

        if(!findUser){
            throw new NotFoundException('User not found')
        }

        const matchProduct = findUser.order.filter(order =>{
            return order.items.find(item => {
              return item.product?.id == product.id
            })
        })

        if(matchProduct.length < 1){
            throw new NotFoundException('you cannot review products you did not buy')
        }

        const review = this.reviewRepository.create({
            // ...dto,
            rating:dto.rating,
            comment:dto.comment,
            user:{id:findUser.id},
            product
        })

        return await this.reviewRepository.save(review)



    }

    async getAproductReviews(productId: string){
        const product = await this.productService.findById(productId)

        if(product.review.length == 0){
            throw new NotFoundException('No reviews yet')
        }

        return product.review


    }

    async getAllReviews(){
        const review = await this.reviewRepository.find()

        return review;
    }
}
