

import { IsNotEmpty, IsOptional, IsString } from "class-validator";


export class UpdateStoreDto{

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