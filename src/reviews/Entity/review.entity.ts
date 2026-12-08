import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, JoinColumn, CreateDateColumn, UpdateDateColumn } from "typeorm";
import { User } from "../../user/entity/user.entity.js";
import { Product } from "../../product/entity/product.entity.js";
import { Order } from "../../order/Entity/order.entity.js";
import type { Relation } from "typeorm";
 

@Entity()
export class Review{
    @PrimaryGeneratedColumn()
    id: string;

    @Column('int')
    rating:number;

    @Column({type: 'text', nullable: false})
    comment: string;

    @ManyToOne(()=> User)
    @JoinColumn()
    user:Relation<User>

    @ManyToOne(()=> Product,{onDelete:'CASCADE', nullable: false})
    @JoinColumn()
    product:Relation<Product>

    @ManyToOne(()=>Order, {nullable: true})
    @JoinColumn()
    order:Relation<Order>;

    @CreateDateColumn()
    created_at:Date

    @UpdateDateColumn()
    updated_at:Date


}