import { IsNotEmpty, IsString } from "class-validator";

export class AddWishlistItem{

    @IsString()
    @IsNotEmpty()
    product_id:string;
    
}