
import { IsEmail, IsNotEmpty, IsOptional, IsString , IsIn} from "class-validator";
import { User, UserRole } from "../../user/entity/user.entity.js";


export class RegisterDto{

    @IsEmail()
    @IsNotEmpty()
    email: string;

    @IsString()
    @IsNotEmpty()
    password:string;

    @IsIn([UserRole.CUSTOMER, UserRole.MERCHANT])
    @IsOptional()
    role: UserRole;

    @IsString()
    @IsOptional()
    first_name: string;

    @IsString()
    @IsOptional()
    last_name: string;


}