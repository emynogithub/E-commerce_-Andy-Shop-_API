import { Controller, Post, Body, Get, Param, Delete, Patch, UseGuards } from '@nestjs/common';
import { AddressesService } from './addresses.service.js';
import { currentUser } from '../auth/decorators/current-user.decorator.js';
import { CreateAddressDto } from './dto/create.address.js';
import { User } from '../user/entity/user.entity.js';
import { UpdateAddressDto } from './dto/update.address.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';

@UseGuards(JwtAuthGuard)
@Controller('addresses')
export class AddressesController {
  constructor(private readonly addressesService: AddressesService) {}

  @Post()
   async createAddress(@currentUser() user: User,
    @Body() createAddress: CreateAddressDto){
      return await this.addressesService.createAddress(user, createAddress)
    }

    @Get()
    async findAll(@currentUser()user:User){
      return await this.addressesService.findAll(user)
    }

    @Get(':id')
    async findOne(@Param('id')id: string, @currentUser()user: User){
      return this.addressesService.findone(id, user)

    }

    @Patch(':id')
    async updateAddress(
      @Param('id')id: string,
      @currentUser()user: User,
      @Body()updateAddress: UpdateAddressDto){
        return await this.addressesService.updateAddress(id,user, updateAddress)



    }
     
    @Delete(':id')
    async deleteAddress(
      @Param('id')id: string,
      @currentUser()user:User,
     ){
      return await this.addressesService.deleteAddress(id, user)
     }

    
}
