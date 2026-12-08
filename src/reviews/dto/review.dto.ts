import { IsInt, IsNotEmpty, IsString , Min , Max} from "class-validator";



export class ReviewDto{
    @IsString()
    @IsNotEmpty()
    comment:string;

    @IsNotEmpty()
    @IsInt()
    @Min(0)
    @Max(5,)
    rating:number
}