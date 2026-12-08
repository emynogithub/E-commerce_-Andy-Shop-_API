
import { OrderItem } from "./order-item.entity.js";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { User } from '../../user/entity/user.entity.js';
import type { Relation } from "typeorm";
import { Payment } from "../../payment/entity/payment.entity.js";



export enum  OrderStatus{
    
    PENDING ='PENDING',
    PAID = 'PAID',
    COMPLETED = 'COMPLETED',
    CANCELLED = 'CANCELLED'

}

@Entity('orders')
export class Order {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({type:'text', nullable:true})
    shipping_Address_snapshot:string;

    @Column('decimal',{precision: 10, scale: 2, default: 0})
    total_amount: number;

    @Column({
        type:'enum',
        enum:OrderStatus,
        default: OrderStatus.PENDING
    })
    status: OrderStatus;

    @ManyToOne(()=> User, (user)=> user.order,)
    @JoinColumn({name: 'user_id'})
    user:Relation<User>;

    @OneToMany(()=> OrderItem, (orderItem)=> orderItem.order,{cascade:true, eager: true})
    items: Relation<OrderItem[]>

    @OneToMany(()=> Payment,(payment)=> payment.order)
    payment:Payment[]

    @CreateDateColumn()
    created_at:Date;

    @UpdateDateColumn()
    updated_at:Date;

}

