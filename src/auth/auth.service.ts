import  bcrypt  from 'bcrypt';
import { LoginDto } from './dto/login.dto.js';
import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
// import { Repository } from 'typeorm';
import { User } from '../user/entity/user.entity.js';
import { UserService } from '../user/user.service.js';
import { JwtService } from '@nestjs/jwt';
import { RegisterDto } from './dto/register.dto.js';
import { log } from 'node:console';
import { UpdateProfileDto } from './dto/update-profile.dto.js';

@Injectable()
export class AuthService {
    constructor(
        // @InjectRepository(User)
      private readonly userService: UserService,
      private readonly jwtservice: JwtService
    ){}

    async registerUser(registerDto: RegisterDto){
        const existingUser = await this.userService.findByEmail(registerDto.email)

        if(existingUser){
            throw new BadRequestException('User already exist')
        }

        const user = await this.userService.registerUser(registerDto)

        const payload = {
            sub: user.id,
            email: user.email,
            role: user.role
        }

        const {password, ...userDetails} = user

        return{
            access_token: this.jwtservice.sign(payload),
            userDetails
        }

    }

    async login(loginDto: LoginDto){
        
        const user = await this.userService.findByEmail(loginDto.email)

        if(!user){
            throw new BadRequestException('wrong Username and Password!')
        }

        const isValidPassword = await bcrypt.compare(loginDto.password, user.password)

        if(!isValidPassword){
            throw new UnauthorizedException('wrong email and password')
        }

        const payload = {sub: user.id, email: user.email, role:user.role}

        const {password, ...otherDetails} = user


       return {
          access_token: this.jwtservice.sign(payload),
          user: otherDetails


       }
    }


    //Get profile


    async  getProfile(userId: string){
        const user = await this.userService.findById(userId)

        if(!user) throw new UnauthorizedException()

        const {password, ...safeResult} = user;

        return safeResult;
    }


    //update profile

    async updateProfile(userId: string, updatedField: UpdateProfileDto){

        const user = await this.userService.updateProfile(userId, updatedField)

        const {password, ...OtherDetails} = user;

        return OtherDetails;

    }



}
