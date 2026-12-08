import { IsEnum, IsString, IsOptional , IsInt, Min, Max, IsDateString} from "class-validator";
import { Type } from "class-transformer";


export enum Order{
    ASC = 'ASC',
    DESC = 'DESC'
}

export class PageOptionDto {
    @IsEnum(Order)
    @IsOptional()
    readonly order: Order = Order.ASC

    @IsString()
    @IsOptional()
    readonly orderBy: string = 'created_at';

    @Type(()=> Number)
    @IsInt()
    @Min(1)
    @IsOptional()
    readonly page: number = 1


    @Type(()=> Number)
    @IsInt()
    @Min(1)
    @Max(100)
    @IsOptional()
    readonly limit: number = 10


    @IsDateString()
    @IsOptional()
    readonly startDate: string;

    @IsDateString()
    @IsOptional()
    readonly endDate: string;


    get skip(): number{
        return ((this.page ?? 1) - 1) * (this.limit ?? 10) 
    }
}