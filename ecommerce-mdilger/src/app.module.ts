import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { ProductsModule } from './products/products.module';
import { LoggerMiddleware } from './middlewares/logger.middleware';
import { CategoriesModule } from './categories/categories.module';
import { OrdersModule } from './orders/orders.module';
// import { OrderDetailsModule } from './order-details/order-details.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import typeorm from './config/typeOrmConfig'
import { TypeOrmModule } from '@nestjs/typeorm';
import { FileUploadModule } from './file-upload/file-upload.module';

@Module({
  imports: [ ConfigModule.forRoot({ isGlobal:true, load: [typeorm]}),
  TypeOrmModule.forRootAsync({
    inject:[ConfigService],
    useFactory: (config: ConfigService) => config.get('typeorm')!,
  }),
    UsersModule, 
    ProductsModule, 
    AuthModule, 
    CategoriesModule, 
    OrdersModule, FileUploadModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
      consumer.apply(LoggerMiddleware).forRoutes('*');
  }
}
