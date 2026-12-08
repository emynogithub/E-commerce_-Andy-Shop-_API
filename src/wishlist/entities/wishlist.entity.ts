import { Entity, OneToMany, PrimaryGeneratedColumn , OneToOne, CreateDateColumn, UpdateDateColumn, JoinColumn} from "typeorm";
import { User } from "../../user/entity/user.entity.js";
import { WishlistItem } from "./wishlist-item.entity.js";
import type { Relation } from "typeorm";


@Entity()
export class Wishlist{
    @PrimaryGeneratedColumn('uuid')
    id:string;

    @OneToMany(()=> WishlistItem, (item)=> item.wishlist)
    items: WishlistItem[]

    @OneToOne(()=> User,{onDelete:'CASCADE'})
    @JoinColumn()
    user: Relation<User>;

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    upated_at:Date;




}