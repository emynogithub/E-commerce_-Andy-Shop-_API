import { RegisterDto } from './dto/register.dto.js';
import { Controller, Param, Get, Request, UseGuards, Patch } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { Post , Body} from '@nestjs/common';
import { LoginDto } from './dto/login.dto.js';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';
import { UpdateProfileDto } from './dto/update-profile.dto.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {

  }
  @Post('register')
  async registerUser(@Body() registerDto: RegisterDto){
    return await this.authService.registerUser(registerDto)
  }

  @Post('login')
  async loginUser(@Body() loginDto: LoginDto){
     return await this.authService.login(loginDto)
  }

 @UseGuards(JwtAuthGuard)
  @Get('me')
  async getProfile(@Request () req: any){
    return await this.authService.getProfile(req.user.id)
  }
  @UseGuards(JwtAuthGuard)
  @Patch('me')
  async updateProfile(@Request() req: any,
   @Body()updateprofile: UpdateProfileDto){
    return this.authService.updateProfile(req.user.id, updateprofile)
  }


  




}
