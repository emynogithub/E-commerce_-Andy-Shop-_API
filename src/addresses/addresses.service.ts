import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Address } from './entities/address.entity.js';
import { Repository } from 'typeorm';
import { CreateAddressDto } from './dto/create.address.js';
import { User } from '../user/entity/user.entity.js';
import { UpdateAddressDto } from './dto/update.address.js';

@Injectable()
export class AddressesService {

    constructor(
    @InjectRepository(Address)
    private readonly addressRepository: Repository<Address>
    ){}


    async createAddress(user: User, createAddress: CreateAddressDto){

        if(createAddress.is_default){
            await this.addressRepository.update({
                user:{id: user.id} },
              {is_default: false})
        }

        const address = this.addressRepository.create({
            ...createAddress,
            user
        })

        return this.addressRepository.save(address);

    }


    async findAll(user:User){
        return this.addressRepository.find({
            where:{user:{id: user.id}},
            order: {is_default: 'DESC', created_at: 'DESC'}
        });
    }

    async findone(id: string, user: User){
        const Address = await this.addressRepository.findOne({
            where:{id, user:{id:user.id}}})

            if(!Address){
                throw new NotFoundException('Address Not Found')
            }

            return Address;
    }


    async updateAddress(id: string, user:User, updateAddress: UpdateAddressDto){

        const Address = await this.findone(id, user)

        if(updateAddress.is_default && !Address.is_default){
            await this.addressRepository.update(
                {user:{id:user.id}},
                {is_default: false}
            )
        }


        Object.assign(Address, updateAddress)

        return await this.addressRepository.save(Address)

    }


    async deleteAddress(id: string, user: User){
        const address = await this.findone(id, user)

        await this.addressRepository.remove(address)
    }

    



}
