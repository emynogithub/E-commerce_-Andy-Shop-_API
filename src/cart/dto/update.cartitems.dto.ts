// import { PartialType } from "@nestjs/mapped-types";
// import { AddCartItemDto } from "./add-cartitems.dto.js";


// export class UpdateItemDto extends PartialType(AddCartItemDto){}

import { IsInt, IsNotEmpty, IsString , Min} from "class-validator";


export class UpdateItemDto{

    @IsString()
    @IsNotEmpty()
    product_id: string;

    @IsInt()
    @Min(1)
    quantity: number;
}