import { Controller } from '@nestjs/common';
import { UserService } from './user.service.js';
import { Get } from '@nestjs/common';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  async findAll(){
    return this.userService.findAll()
  }
}
