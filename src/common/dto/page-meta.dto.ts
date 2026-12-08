import { PageOptionDto } from './page-options.dto.js';



export interface pageMetaDtoParameters{
    pageOptionDto: PageOptionDto;
    itemCount: number;

}


export class PageMetaDto{
    readonly page: number;
    readonly limit: number;
    readonly itemCount: number;
    readonly pageCount: number;
   readonly hasPreviousPage: boolean;
   readonly hasNextpage: boolean;


   constructor({pageOptionDto, itemCount}: pageMetaDtoParameters){
    this.page = pageOptionDto.page ?? 1;
    this.limit = pageOptionDto.limit ?? 10;
    this.itemCount = itemCount;

    this.pageCount = Math.ceil(this.itemCount / this.limit)
    this.hasPreviousPage = this.page > 1;
    this.hasNextpage = this.page < this.pageCount;

   }

}

