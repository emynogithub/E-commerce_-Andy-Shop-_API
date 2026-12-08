import { Product } from './../../product/entity/product.entity.js';
import { Entity , Column, ManyToOne, CreateDateColumn, UpdateDateColumn , PrimaryGeneratedColumn} from "typeorm";
// import { PrimaryGeneratedColumn } from "typeorm/browser";
import { Cart } from "./cart.entity.js";
// import { Product } from "../../product/entity/product.entity.js";
import type { Relation } from 'typeorm';

@Entity('cart-item')
export class CartItems {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column('int')
    quantity: number

    @ManyToOne(()=> Cart, (cart)=> cart.items, {onDelete: 'CASCADE', eager: true})
    cart: Relation<Cart>;

    @ManyToOne(()=> Product, {eager: true, onDelete: 'CASCADE'})
    Product: Product;

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    updated_at: Date;

}