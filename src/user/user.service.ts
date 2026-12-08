import { UpdateProfileDto } from './../auth/dto/update-profile.dto.js';
import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entity/user.entity.js';
import * as bcrypt from 'bcrypt';
import { RegisterDto } from '../auth/dto/register.dto.js';
import { BadRequestException } from '@nestjs/common';

@Injectable()
export class UserService {
    constructor(

    @InjectRepository(User)

    private readonly userRepository: Repository<User>

    ){}


    async registerUser(registerDto: RegisterDto): Promise<User>{

        
        const hashedPassword = await bcrypt.hash(registerDto.password, 10)

        const user = this.userRepository.create({
            ...registerDto,
            password: hashedPassword
        })

        return this.userRepository.save(user)

    }


    async findByEmail(email: string): Promise<User | null>{
        return this.userRepository.findOne({where: {email}})
    }

    async findById(id: string): Promise<User | null>{
        const user = await this.userRepository.findOne({
            where:{id: id},
            relations:{
                order:{
                    items:{
                        product:true
                    }
                }
            }
        })
        if(!user){
            throw new NotFoundException('user not found!')
        }

        return user;
    }

    async findAll(){
       const users = await this.userRepository.find()

       const allUsers = users.map((u)=>{
        const {password, ...otherDetails} = u

        return otherDetails
       })

       return allUsers;
        

    }


    //updateprofile

    async updateProfile(userId: string, updatedField :UpdateProfileDto){

        const user = await this.userRepository.findOne({where:{id:userId}})

        if(!user) throw new UnauthorizedException('invalid user')

        Object.assign(user, updatedField)

        return user


    }



    

    
}
