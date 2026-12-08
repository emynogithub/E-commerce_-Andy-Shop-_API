import { PageMetaDto } from './../common/dto/page-meta.dto.js';
import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Store } from './entities/store.entity.js';
import { Repository } from 'typeorm';
import { CreateStoreDto } from './dto/create-store.dto.js';
import { User } from '../user/entity/user.entity.js';
import { StoreQueryDto } from './dto/store-query.dto.js';
import { PageOptionDto } from '../common/dto/page-options.dto.js';
import { PageDto } from '../common/dto/page.dto.js';
import { UpdateStoreDto } from './dto/update-store.js';

@Injectable()
export class StoresService {
    constructor(
        @InjectRepository(Store)
        private readonly storeRepository: Repository<Store>
    ){}


    async createStore(createStoreDto: CreateStoreDto, merchant: User): Promise<Store>{
        const existingStore = await this.storeRepository.findOne({ 
            where:{name: createStoreDto.name}
        })

        if(existingStore){
            throw new BadRequestException('store name already taken')
        }

        const store =  this.storeRepository.create({
            ...createStoreDto,
            merchant: merchant
        })

        return this.storeRepository.save(store);

    }


    async findById(id: string): Promise<any>{
        const store = structuredClone(await this.storeRepository.findOne({
            where:{id},relations:{product: true, merchant: false}}))
            

        

        if(!store) throw new BadRequestException('not found')

            const{password, ... safeDetails} = store.merchant
            const result = {...store, merchant: safeDetails}
            
            console.log(result)
        return result;



    }



    //find all the stores

    async findAll(queryDto: StoreQueryDto){
        const queryBuilder = this.storeRepository.createQueryBuilder('store')
        queryBuilder.leftJoinAndSelect('store.merchant', 'merchant')

        if(queryDto.search){
          queryBuilder.andWhere('store.name ILIKE : search',{
            search: `%${queryDto.search}%`
          })

        }


        if(queryDto.startDate){
            queryBuilder.andWhere('store.created_at <= :startDate',{
                startDate: new Date(queryDto.startDate)
            })
        }


        if(queryDto.endDate){
            queryBuilder.andWhere('store.created_at <= :endDate',{
                endDate: new Date(queryDto.endDate)
            })
        }

            const orderColumn = queryDto.orderBy? `store.${queryDto.orderBy}` : `store.created_at`;

            queryBuilder.orderBy(orderColumn, queryDto.order)
            
            const itemCount = await queryBuilder.getCount()
    
            const {entities} = await queryBuilder.getRawAndEntities()

            
    
            const pageMetaDto = new PageMetaDto({
                itemCount,
                pageOptionDto: queryDto
            });
    
            return new PageDto(entities, pageMetaDto)
        

    }

    async update(id:string, updateStore: UpdateStoreDto, merchant: User){
        const store = await this.findById(id)

        if(store.merchant.id !== merchant.id){
            throw new BadRequestException('you do not own this store')
        }

        Object.assign(store, updateStore)


        return this.storeRepository.save(store)
    }

    async remove(id: string, merchant: User){
        const store = await this.findById(id)

        if(store.merchant.id !== merchant.id){
          throw new BadRequestException('you do not own this store')
        }

        await this.storeRepository.remove(store)
    }
}
