import { PartialType } from "@nestjs/mapped-types";
import { AddWishlistItem } from "./add-wishlist-item.Dto.js";


export class UpdateItems extends PartialType(AddWishlistItem){}