import { Entity, OneToMany, PrimaryGeneratedColumn , OneToOne, CreateDateColumn, UpdateDateColumn, JoinColumn} from "typeorm";
import { User } from "../../user/entity/user.entity.js";
import { UpdateAddressDto } from "../../addresses/dto/update.address.js";
import { CartItems } from "./cart-items.entity.js";

@Entity('carts')
export class Cart {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @OneToOne(()=> User)
    @JoinColumn()
     user: User


    @OneToMany(()=> CartItems, (cartitems)=> cartitems.cart)
    items: CartItems[]

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    updated_at: Date;

}