import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { ProductsModule } from './products/products.module';
import { LoggerMiddleware } from './middlewares/logger.middleware';
import { CategoriesModule } from './categories/categories.module';
import { OrdersModule } from './orders/orders.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import typeorm from './config/typeOrmConfig'
import { TypeOrmModule } from '@nestjs/typeorm';
import { FileUploadModule } from './file-upload/file-upload.module';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [ ConfigModule.forRoot({ isGlobal:true, load: [typeorm]}),
  TypeOrmModule.forRootAsync({
    inject:[ConfigService],
    useFactory: (config: ConfigService) => config.get('typeorm')!,
  }),
    JwtModule.register({
      global: true,
      signOptions: {expiresIn: "60m"},
      secret: process.env.JWT_SECRET,
    }),
    UsersModule, 
    ProductsModule, 
    AuthModule, 
    CategoriesModule, 
    OrdersModule,
  FileUploadModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
      consumer.apply(LoggerMiddleware).forRoutes('*');
  }
}
