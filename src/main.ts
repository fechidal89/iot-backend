import { ApiKeyGuard } from './auth/api-key.guard';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  const builder = new DocumentBuilder()
    .setTitle('IoT Backend API')
    .setDescription('API documentation for IoT Backend')
    .setVersion('1.0')
    .addApiKey(
      { type: 'apiKey', name: 'x-api-key', in: 'header' },
      'api-key'
    )
    .build();
  const document = SwaggerModule.createDocument(app, builder);

  SwaggerModule.setup('api', app, document);

  app.useGlobalPipes(new ValidationPipe({
    transform: true,
    forbidNonWhitelisted: true,
  }));
  app.useGlobalGuards(new ApiKeyGuard(configService));
  app.enableCors({
    origin: [
      `http://localhost:${configService.get('FRONTEND_PORT') ?? 8080}`
    ],
    methods: [
      "GET",
      "POST",
      "PUT",
      "DELETE"
    ]
  });

  await app.listen(configService.get('PORT') ?? 3000);
}
bootstrap();
