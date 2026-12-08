import { Product } from './../../product/entity/product.entity.js';
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Order } from './order.entity.js';
import type { Relation } from 'typeorm';

@Entity()
export class OrderItem{

    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column('int')
    quantity: number;

    @Column('decimal', {precision: 10, scale: 2})
    price_at_purchase: number;

    @Column({type:'varchar', length: 255, nullable:false})
    Product_name: string;

    @ManyToOne(()=>Order, (order)=> order.items, {onDelete: 'CASCADE'})
    order:Relation<Order>;

    @ManyToOne(()=> Product, {
        eager: true,
        nullable: true,
        onDelete: 'SET NULL'
    }) product: Product | null

    @CreateDateColumn()
    created_at: Date

    @UpdateDateColumn()
    updated_at: Date;



}