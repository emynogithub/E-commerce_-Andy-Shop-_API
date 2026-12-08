
import { IsNotEmpty, IsString } from "class-validator";


export class PaymentDTO{
    @IsString()
    @IsNotEmpty()
    method: string;

    
}


