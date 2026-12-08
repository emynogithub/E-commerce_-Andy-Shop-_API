import { Wishlist } from './../../wishlist/entities/wishlist.entity.js';
import { Entity, PrimaryGeneratedColumn, Column ,ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, OneToMany} from "typeorm";
import { Category } from "../../categories/entities/categories.entity.js";
import { Store } from "../../stores/entities/store.entity.js";
import type { Relation } from "typeorm";
import { WishlistItem } from "../../wishlist/entities/wishlist-item.entity.js";
import { Review } from '../../reviews/Entity/review.entity.js';




@Entity('Products')
export class Product {
    @PrimaryGeneratedColumn('uuid')
    @Column({type:'uuid', name:"id" , primary: true})
    id: string;

    @Column({name:'name',type:'varchar', length: 255, nullable:false})
    name: string;

    @Column({type:'text', nullable:true})
    description: string

    @Column({type: 'varchar', nullable: true})
    image_url: string;

    @ManyToOne(()=> Category, (category)=> category.product, {nullable:true, onDelete:'SET NULL'})
    @JoinColumn({name: 'category_id'})
    category: Relation<Category>;


    @Column('decimal', {precision:10, scale: 2})
    price: number;

    @Column('int')
    stock_quantity: number;

    @ManyToOne(()=> Store, {eager:true, onDelete:'CASCADE'})
    @JoinColumn({name: 'store_id'})
    store: Relation<Store>;

    @OneToMany(()=> WishlistItem, (items)=> items.product)
    items: WishlistItem[]; 

    @OneToMany(()=> Review,(review)=>review.product)
    review:Review[]

    @CreateDateColumn()
    created_at:Date;

    @UpdateDateColumn()
    updated_at:Date;

    @DeleteDateColumn()
    delete_at: Date;

}