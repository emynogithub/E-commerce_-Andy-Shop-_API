import { PartialType } from "@nestjs/mapped-types";
import { CreateProductDtO } from "./create.product.entity.js";


export class UpdateProductDto extends PartialType(CreateProductDtO){}