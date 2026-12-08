import { IsNotEmpty, IsOptional, IsString } from "class-validator";


export class CreateStoreDto{

    @IsString()
    @IsNotEmpty()
    name: string;

    @IsOptional()
    @IsString()
    description: string;

    @IsString()
    @IsOptional()
    logo_url: string;
}