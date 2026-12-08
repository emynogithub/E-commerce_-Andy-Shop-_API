import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { AuthController } from './auth.controller.js';
import { JwtModule } from '@nestjs/jwt';
import { UserModule } from '../user/user.module.js';
import { ConfigService , ConfigModule} from '@nestjs/config';
import { JwtStrategy } from './guards/jwt.strategy.js';

@Module({
  imports: [UserModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService)=>({
        secret: configService.get<string>('JWT_SECRET') || 'super-secret',
        signOptions: {expiresIn: '30m'}
      })
    })

  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy],  
  exports: [AuthService]
})
export class AuthModule {}
