import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany, CreateDateColumn, UpdateDateColumn } from "typeorm";
import { Product } from "../../product/entity/product.entity.js";


@Entity({name: 'category'})
export class Category{
    @PrimaryGeneratedColumn('uuid')
    // @Column({type:'uuid', name: 'category_id'})
    id:string;

    @Column({unique: true})
    name: string;

    @Column({unique: true})
    slug: string;

    @Column({type: 'text', nullable: true})
    description: string;

    @ManyToOne(()=> Category,(category)=> category.subCategories,{
        nullable: true,
        onDelete: 'SET NULL'
    })
    @JoinColumn({name:'parent_id'})
    parent: Category;


    @OneToMany(()=> Category, (Category)=> Category.parent)
    subCategories: Category[]

    @OneToMany(()=> Product, (product)=>product.category)
    product:Product[]

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    updated_at: Date;


}