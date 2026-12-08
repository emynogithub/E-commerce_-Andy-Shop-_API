
import { StoresService } from './../stores/stores.service.js';
import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from './entity/product.entity.js';
import { CreateProductDtO } from './dto/create.product.entity.js';
import { Repository } from 'typeorm';
import { User } from '../user/entity/user.entity.js';
import { CategoriesService } from '../categories/categories.service.js';
import { UpdateProductDto } from './dto/update.product.js';

@Injectable()
export class ProductService {
    constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,

    private readonly storesService: StoresService,

    private readonly categoryService: CategoriesService
    ){}


    async create(createProductDto: CreateProductDtO, merchant: User){
        const store = await this.storesService.findById(createProductDto.store_id)

        console.log('========',store.merchant.id)

        console.log('====++====',merchant.id)

        if(store.merchant.id !== merchant.id){
            throw new ForbiddenException('you are only permitted to add to your store')
        }
        const category = await this.categoryService.findbyId(createProductDto.category_id)
        if(!category){
            throw new NotFoundException('Category not found!')
        }

        
        const product = this.productRepository.create({
            ...createProductDto,
            store,
            category


        })
        // console.log(product)

        return this.productRepository.save(product)

    

    }

    async findAll(){
        return await this.productRepository.find()
    }


     async findById(id: string){
      
      const product = await this.productRepository.findOne({
        where:{id}
      })

        if(!product){
        throw new NotFoundException('product Not Found!')
         }

      return product;

    }

    async update(id: string, updateProductDto: UpdateProductDto, merchant: User){

        let product = await this.findById(id)

        if(product.store.merchant.id !== merchant.id){
            throw new ForbiddenException('You cannot update this product')
        }

        const {store_id,category_id, ...rest} = updateProductDto

        // product =  this.productRepository.create({
        //     ...product,
        //     ...updateProductDto

        // })


        if(store_id){
            const store = await this.storesService.findById(store_id)

            if(store.merchant.id !== merchant.id){
                throw new ForbiddenException('this store does not belong to you')
            }

            product.store = store;

        }
        if(category_id){
            const category = await this.categoryService.findbyId(category_id)
            
            product.category = category
        }


        Object.assign(product, rest)


        


        return this.productRepository.save(product)

    }


    async findBystore(id: string){
        const store = await this.storesService.findById(id)

        if(!store){
            throw new NotFoundException('this does not exist')
        }

        const {merchant , ...rest} = store

        return rest;

        

    }

    async remove(id: string, merchant: User){
        const product = await this.findById(id)

        if(product.store.merchant.id !== merchant.id){
            throw new ForbiddenException('product must belong to your store')
        }

         this.productRepository.remove(product)

         return{
            message:`${product} deleted succesfully`
         }
    }



}
