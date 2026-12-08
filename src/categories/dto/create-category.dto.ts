import { IsNotEmpty, IsOptional, IsString } from "class-validator";


export class CreateCategoryDto{
    @IsNotEmpty()
    @IsString()
    name: string;

    @IsString()
    @IsOptional()
    description: string;

    @IsOptional()
    @IsString()
    parent_id: string;



}