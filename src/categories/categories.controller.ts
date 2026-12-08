import { UpdateCategoryDto } from './dto/update-category.dto.js';
import { Controller, Post , Body, Get, Param , Patch, Delete} from '@nestjs/common';
import { CategoriesService } from './categories.service.js';
import { CreateCategoryDto } from './dto/create-category.dto.js';
import { currentUser } from '../auth/decorators/current-user.decorator.js';

@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @Post()
  async createCategory(@Body() createCategory: CreateCategoryDto){
    return await this.categoriesService.createCategory(createCategory)

  }

  @Get()
  async findAll(){
    return await this.categoriesService.findAll()
  }

  @Get(':id')
  async findbyId(@Param('id') id: string){
    return await this.categoriesService.findbyId(id)
  }

  @Patch(':id')
  async Update(@Param('id') id: string, @Body() updateCategory: UpdateCategoryDto ){
    return await this.categoriesService.update(id, updateCategory)

  }

  @Delete(':id')
  async remove(@Param('id') id: string){
     return await this.categoriesService.remove(id) 
  }
}
