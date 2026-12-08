import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from "typeorm";
import { Order } from "../../order/Entity/order.entity.js";

export enum UserRole{
    ADMIN = 'ADMIN',
    MERCHANT = 'MERCHANT',
    CUSTOMER = 'CUSTOMER'

}


@Entity({name: 'users'})
export class User {

    @PrimaryGeneratedColumn('uuid')
    @Column({type:'uuid', name: 'id', primary: true})
    id: string;

    @Column({unique: true, name: 'email', nullable: false})
     email: string;

    @Column({name:'password', nullable: true})
    password!: string;

    @Column({type:'enum', enum: UserRole, default: UserRole.CUSTOMER})
    role: UserRole

    @Column({name:'firstName', nullable:false})
    first_name: string;

    @Column({name:'lastName', nullable:false})
    last_name: string;


    @Column({type: 'varchar', nullable: true})
    avatar_url?: string;

    @OneToMany(()=>Order, (order)=>order.user)
    order:Order[]

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    Updated_at: Date;


}
