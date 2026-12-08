import { Controller, Post, Body, Get , Param, UseGuards, Query} from '@nestjs/common';
import { StoresService } from './stores.service.js';
import { CreateStoreDto } from './dto/create-store.dto.js';
import { currentUser } from '../auth/decorators/current-user.decorator.js';
import { User, UserRole } from '../user/entity/user.entity.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { StoreQueryDto } from './dto/store-query.dto.js';
import { UpdateStoreDto } from './dto/update-store.js';

@Controller('stores')
export class StoresController {
  constructor(private readonly storesService: StoresService) {}


  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.MERCHANT)
  @Post()
  async createStore(
    @Body() createStoreDto: CreateStoreDto,
    @currentUser() user: User
  ){
    return await this.storesService.createStore(createStoreDto, user)
  }

  
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.MERCHANT)
  @Get(':id')
  async findStore(@Param('id') id: string){
    return this.storesService.findById(id)

  }

  @Get()
  async findAll(@Query() queryDto: StoreQueryDto){
    return this.storesService.findAll(queryDto)

  }

  @Get(':id')
  async update(
    @Param('id') id: string,
    @Body() updateStoreDto: UpdateStoreDto,
    @currentUser() user: User
  ){
    return this.storesService.update(id, updateStoreDto, user)
  }
}
