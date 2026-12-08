import { PartialType } from "@nestjs/mapped-types";
import { CreateAddressDto } from "./create.address.js";


export class UpdateAddressDto extends PartialType(CreateAddressDto){}