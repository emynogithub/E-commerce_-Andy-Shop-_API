import { StoresModule } from './stores/stores.module.js';
import { Module } from '@nestjs/common';
// import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';

import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserModule } from './user/user.module.js';
import { AuthModule } from './auth/auth.module.js';
import { CategoriesModule } from './categories/categories.module.js';
import { ProductModule } from './product/product.module.js';
import { MediaController } from './media/media.controller.js';
import { MediaModule } from './media/media.module.js';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { AddressesModule } from './addresses/addresses.module.js';
import { CartModule } from './cart/cart.module.js';
import { WishlistModule } from './wishlist/wishlist.module.js';
import { OrderModule } from './order/order.module.js';
import { PaymentModule } from './payment/payment.module.js';
import { ReviewsModule } from './reviews/reviews.module.js';


// export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com,
    // then run `npx @nestjs/observe link` to write your key pair into .env.
    // ObserveModule.forRoot({
      // appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      // appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      // serviceId: 'andy-shop',
    // }),
    ServeStaticModule.forRoot({
      rootPath: join(process.cwd(), 'uploads'),
      serveRoot: '/uploads'
    }),




    ConfigModule.forRoot({isGlobal: true}),

    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || '127.0.0.1',
      port: parseInt(process.env.DB_PORT as string, 10) || 5432,
      username: process.env.DB_USERNAME || 'postgres',
      password: process.env.DB_PASSWORD|| 'Emino101A.',
      database: process.env.NAME || 'andy_shop_db',
      autoLoadEntities: true,
      synchronize: true,
    }),

      UserModule,
      StoresModule,
      AuthModule,
      CategoriesModule,
      ProductModule,
      MediaModule,
      AddressesModule,
      CartModule,
      WishlistModule,
      OrderModule,
      PaymentModule,
      ReviewsModule 
  ],
  controllers: [AppController, MediaController],
  // providers: [],
})
export class AppModule {}
