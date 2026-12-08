import { Body, Controller,Get,Post, UseGuards ,Param, Patch, Delete} from '@nestjs/common';
import { ProductService } from './product.service.js';
import { currentUser } from '../auth/decorators/current-user.decorator.js';
import { User } from '../user/entity/user.entity.js';
import { CreateProductDtO } from './dto/create.product.entity.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { UpdateProductDto } from './dto/update.product.js';

@Controller('product')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  async createProduct(
    @Body() createProductDto: CreateProductDtO,
    @currentUser() merchant: User){
      return await this.productService.create(createProductDto, merchant)
    }
     
    @Get()
    async findAll(){
      return await this.productService.findAll()
    }
    @Get(':id')
    async findById(@Param('id') id: string){
      
      return await this.productService.findById(id)

    

    }


    @UseGuards(JwtAuthGuard)
    @Patch(':id')
    async updateProduct(
      @Param('id') id:string,
      @Body()updateProduct: UpdateProductDto,
      @currentUser()merchant: User){
        return this.productService.update(id, updateProduct,merchant)

      }


      @Get('/stores/:storeId')
      async findByStore(@Param('storeId') id: string){

        return this.productService.findBystore(id)


      }
      @UseGuards(JwtAuthGuard)
      @Delete(':productId')
      async removeProduct(
        @Param('productId') id: string,
        @currentUser() merchant:User){
          return this.productService.remove(id, merchant)

        }
}
