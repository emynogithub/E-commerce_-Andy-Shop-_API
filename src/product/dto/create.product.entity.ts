import { IsNotEmpty, IsOptional, IsString , IsInt, Min} from "class-validator";



export class CreateProductDtO{

    @IsString()
    @IsNotEmpty()
    name: string;

    @IsOptional()
    @IsString()
    description: string;

    @IsString()
    @IsOptional()
    image_url: string;

    @IsString()
    @IsNotEmpty()
    category_id: string;

    @IsInt()
    @Min(0)
    price: number;

    @IsInt()
    @Min(0)
    stock_quantity: number; 

    @IsString()
    @IsNotEmpty()
    store_id: string;


} 