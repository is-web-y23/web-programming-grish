import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { LoadingTimeInterceptor } from './loading.time.interceptor';
import { LogPageModule } from './log_page/log_page.module';
import { MortgageFindModule } from './mortgage_find/mortgage_find.module';
import { FlatsModule } from './flats/flats.module';
import { AdvertisementsModule } from './advertisements/advertisements.module';
import { FavouritesModule } from './favourites/favourites.module';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';

@Module({
  imports: [
    LogPageModule,
    MortgageFindModule,
    FlatsModule,
    AdvertisementsModule,
    FavouritesModule,
    AuthModule,
    UserModule,
  ],
  controllers: [AppController],
  providers: [
    {
      provide: APP_INTERCEPTOR,
      useClass: LoadingTimeInterceptor,
    },
    AppService,
  ],
})
export class AppModule {}
