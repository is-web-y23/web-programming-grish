import * as hbs from 'hbs';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { LoadingTimeInterceptor } from './loading.time.interceptor';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { BadRequestExceptionFilter } from './filter/bad-req.filter';
import { ForbiddenExceptionFilter } from './filter/forbidden-eq.filter';
import { NotFoundExceptionFilter } from './filter/not-found.filter';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.useStaticAssets(join(__dirname, '..', 'public'));
  app.setBaseViewsDir(join(__dirname, '..', 'views'));
  app.setViewEngine('hbs');
  hbs.registerPartials(join(__dirname, '..', 'views/partials'));
  app.useGlobalInterceptors(new LoadingTimeInterceptor());

  const cookieParser = require('cookie-parser');
  app.use(cookieParser());
  app.useGlobalFilters(
    new BadRequestExceptionFilter(),
    new ForbiddenExceptionFilter(),
    new NotFoundExceptionFilter(),
  );

  const config = new DocumentBuilder()
    .setTitle('Cian')
    .setDescription('Cian description')
    .setVersion('1.0')
    .addCookieAuth('auth_token')
    .addTag('Cash rules everything')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(process.env.PORT || 3000);
}
bootstrap();
