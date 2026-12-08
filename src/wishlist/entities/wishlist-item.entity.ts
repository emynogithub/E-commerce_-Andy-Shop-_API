import { Entity, PrimaryGeneratedColumn, Column, ManyToOne , ManyToMany, JoinTable, CreateDateColumn, UpdateDateColumn, JoinColumn} from "typeorm";
import { Wishlist } from "./wishlist.entity.js";
import { Product } from "../../product/entity/product.entity.js";
import type { Relation } from "typeorm";


@Entity()

export class WishlistItem{
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @ManyToOne(()=> Wishlist, (list)=> list.items)
    wishlist: Relation<Wishlist>;

    @ManyToOne(()=> Product, (product)=> product.items)
    @JoinColumn()
    product: Relation<Product>;

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    updated_at: Date;



    
}