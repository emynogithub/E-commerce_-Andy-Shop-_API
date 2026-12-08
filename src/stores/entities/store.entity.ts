// import { Product } from './../../product/entity/product.entity';
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, OneToMany } from "typeorm";
import { User } from "../../user/entity/user.entity.js";
import { Product } from "../../product/entity/product.entity.js";



@Entity('stores')
export class Store {
    @PrimaryGeneratedColumn('uuid', { name: 'id' })
    id: string;

    @Column({type: 'varchar', length: 255, nullable: false, unique:true, name:'name'})
    name:string;

    @Column({type:'text', nullable: true})
    description: string;

    @Column({type:'varchar', nullable: true})
    logo_url: string;

    @ManyToOne(()=> User,{eager: true, onDelete: 'CASCADE'})
    @JoinColumn({name: 'merchant_id'})
    merchant: User;

    @OneToMany(()=> Product, (product)=>product.store)
    product: Product[]

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    updated_at: Date;

    @DeleteDateColumn()
    deleted_at: Date;



}