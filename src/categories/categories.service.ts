import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Category } from './entities/categories.entity.js';
import { Repository } from 'typeorm';
import { CreateCategoryDto } from './dto/create-category.dto.js';
import { UpdateCategoryDto } from './dto/update-category.dto.js';

@Injectable()
export class CategoriesService {

    constructor(
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>
    ){}

    private generateSlug(name: String): string{
        return name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');
    }



    async createCategory(createCategory: CreateCategoryDto){
        let parent: Category | null = null;

        if(createCategory.parent_id){
            parent = await this.categoryRepository.findOne({
                where:{id: createCategory.parent_id}
            });
            if(!parent){
                throw new  NotFoundException('parent not found!')
            }

        }

        const slug = this.generateSlug(createCategory.name)
        const existing = await this.categoryRepository.findOne({
            where:[{name: createCategory.name}, {slug}]
        })

        if(existing){
            throw new BadRequestException('category with this name exist')
        }


        const category = this.categoryRepository.create({
            name: createCategory.name,
            description: createCategory.description,
            slug,
            parent: parent || undefined
        })

        // console.log(category)

        return this.categoryRepository.save(category)
    }



    async findAll(){
        const categories = await this.categoryRepository.find()

        return categories;

    }



    async findbyId(id: string){
        const category = await this.categoryRepository.findOne({
            where:{id},
            relations:{parent: true, subCategories: true}
        })

        if(!category){
            throw new NotFoundException('category not found!')
        }

        return category;

    }


    async update(id: string, updateCategory: UpdateCategoryDto){
        const category = await this.findbyId(id)
        
        if(updateCategory.parent_id){
            if(updateCategory.parent_id === id){
                throw new NotFoundException('category must not found!')

            }
            const parent = await this.categoryRepository.findOne({
                where:{id: updateCategory.parent_id}
            })

            if(!parent){
                throw new NotFoundException('parent not found')
            }

            category.parent = parent;
            
        }

        if(updateCategory.name && updateCategory.name !== category.name){

            category.name = updateCategory.name;
            category.slug = this.generateSlug(category.name)

            const existing = await this.categoryRepository.findOne({
                where:{slug: category.slug}
            })

            if(existing && existing.id !== id){
                throw new BadRequestException('Another category exist with this name')
            }

        }

        if(updateCategory.description !== undefined){
            category.description = updateCategory.description;
        }

        return this.categoryRepository.save(category)



    }


    async remove(id: string){
        const category = await this.findbyId(id);

        await this.categoryRepository.remove(category)
        return {
            message:`${category.name} has been deleted succesfully`
        }
    }

    
}
