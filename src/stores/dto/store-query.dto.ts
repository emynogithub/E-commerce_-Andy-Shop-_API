import { IsOptional, IsString } from "class-validator";
import { PageOptionDto } from "../../common/dto/page-options.dto.js";


export class StoreQueryDto extends PageOptionDto{

    @IsOptional()
    @IsString()
    readonly search: string
}