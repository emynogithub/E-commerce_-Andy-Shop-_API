import { IsInt, IsNotEmpty, IsString , Min} from "class-validator";


export class AddCartItemDto{

    @IsString()
    @IsNotEmpty()
    product_id: string;

    @IsInt()
    @Min(1)
    quantity: number;
}