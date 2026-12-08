
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Order } from "../../order/Entity/order.entity.js";
import type { Relation } from "typeorm";


export enum PaymentStatus {
    PENDING = 'PENDING',
    SUCCESS = 'SUCCESS',
    FAILED  = 'FAILED'
}


@Entity()
export class Payment{
    @PrimaryGeneratedColumn('uuid')
    id:string;

    @Column({type: 'decimal', precision: 10, scale: 2})
    amount:string | number
    
    @Column({type: 'enum', enum: PaymentStatus, nullable: false})
    status: PaymentStatus;

    @Column()
    method: string;

    @ManyToOne(()=> Order, (order)=> order.payment)
    order: Relation <Order>

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    updated_at: Date
}