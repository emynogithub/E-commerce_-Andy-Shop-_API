import { CartItems } from './../cart/Entities/cart-items.entity.js';
import { CheckoutDto } from './dto/checkout.dto.js';
import { CartService } from './../cart/cart.service.js';
import { BadRequestException, Injectable, NotFoundException, Query } from '@nestjs/common';
import { Order, OrderStatus } from './Entity/order.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository, Relation } from 'typeorm';
import { User } from '../user/entity/user.entity.js';
import { Address } from '../addresses/entities/address.entity.js';
import { OrderItem } from './Entity/order-item.entity.js';
import { Product } from '../product/entity/product.entity.js';



@Injectable()
export class OrderService {
    constructor(
        @InjectRepository(Order)
        private readonly orderRepository: Repository<Order>,
        private cartService:CartService,
        private dataSource: DataSource
    ){}

    async checkout(user:User, checkoutDto: CheckoutDto){
        const cart = await this.cartService.getCart(user)
        if(!cart.items || cart.items.length == 0){
            throw new BadRequestException('Cart is empty');
        }

        const queryRunner = this.dataSource.createQueryRunner()
        await queryRunner.connect();
        await queryRunner.startTransaction()

        try {
            const address = await queryRunner.manager.findOne(Address, {
                where:{ id: checkoutDto.addressId, 
                      user:{ id: user.id}}
            })
            if(!address){
                throw new BadRequestException('Shipping address not found')
            }

            const shipping_address_snapshot = `${address.street}, ${address.city}, ${address.state},${address.postal_code}, ${address.country}`

            let totalAmount = 0;
            const orderItemsToCreate: Partial<OrderItem>[] = []

            for(const cartItems of cart.items){

                const product = await queryRunner.manager.findOne(Product, {
                    where:{id: cartItems.Product.id},
                    lock: {mode: 'pessimistic_write'},
                    loadEagerRelations: false
                })

                if(!product || product.stock_quantity < cartItems.quantity) {
                    throw new BadRequestException(
                        `Insufficient stock for product ${product?.name || cartItems.Product.id}`
                    )
                }

                product.stock_quantity = product.stock_quantity - cartItems.quantity
                await queryRunner.manager.save(product);

                const price = Number(product.price)
                totalAmount += price * cartItems.quantity;

                orderItemsToCreate.push({
                    quantity: cartItems.quantity,
                    price_at_purchase: price,
                    Product_name: product.name,
                    product: product
                })

            }
                let order = queryRunner.manager.create(Order,{
                    user,
                    total_amount:totalAmount,
                    status: OrderStatus.PENDING,
                    shipping_address_snapshot
                });

                order = await queryRunner.manager.save(order)

                for(const item of orderItemsToCreate){
                    const orderItem = queryRunner.manager.create(OrderItem, {
                        ...item,
                        order
                    })

                  await queryRunner.manager.save(orderItem)

                }

                    for (const item of cart.items){
                        const itemToRemove = await queryRunner.manager.findOne(CartItems,{
                            where:{id:order.id},
                            
                        })
                        if(itemToRemove){
                            await queryRunner.manager.remove(itemToRemove)
                        }
                    }

                    await queryRunner.commitTransaction()

                    const savedOrder = await this.orderRepository.findOne({
                        where:{id:order.id},
                        relations:{items: true}
                    })

                    if(!savedOrder) throw new Error('Order not found after saving')
                        return savedOrder
                


                
            

        } catch (error) {
  

            await queryRunner.rollbackTransaction();
            throw error;
            
        }finally{
            await queryRunner.release()
        }
    }


    async findCustomerOrders(){
        return await this.orderRepository.find()
    }

      async findMyOrder(user: User){

        const myOrder = await this.orderRepository.findOne({
            where:{user:{id:user.id}}
        })

        if(!myOrder) throw new NotFoundException('order not found!')

            return myOrder;

    }
}
