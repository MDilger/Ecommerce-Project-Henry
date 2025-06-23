import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  const swaggerDoc= new DocumentBuilder()
  .setTitle('BACKEND Ecommerce-MDilger').setVersion('1.0.0')
  .setDescription("Esta es la api del proyecto m4")
  .addBearerAuth()
  .build()
  
  const document= SwaggerModule.createDocument(app, swaggerDoc);
  SwaggerModule.setup('api', app, document);

  app.useGlobalPipes(new ValidationPipe());
  
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
