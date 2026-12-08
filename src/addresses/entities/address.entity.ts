import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { User } from "../../user/entity/user.entity.js";



@Entity('addresses')
export class Address {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({length: 250})
    street: string;

    @Column({length: 100})
    city: string;

    @Column({length: 100})
    state: string;

    @Column({length:50})
    postal_code: string;

    @Column({length: 100})
    country: string;

    @Column({type: 'boolean', default: false})
    is_default: boolean;

    @ManyToOne(()=> User, {eager: true, onDelete: 'CASCADE'})
    @JoinColumn({name: 'user_id'})
    user: User;

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    updated_at: Date


}