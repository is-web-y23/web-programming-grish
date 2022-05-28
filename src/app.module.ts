import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { LoadingTimeInterceptor } from './loading.time.interceptor';
import { LogPageModule } from './log_page/log_page.module';
import { MortgageFindModule } from './mortgage_find/mortgage_find.module';
import { FlatsModule } from './flats/flats.module';
import { AdvertisementsModule } from './advertisements/advertisements.module';
import { FavouritesModule } from './favourites/favourites.module';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';

@Module({
  imports: [
    LogPageModule,
    MortgageFindModule,
    FlatsModule,
    AdvertisementsModule,
    FavouritesModule,
    AuthModule,
    UserModule,
    ThrottlerModule.forRoot({
      ttl: 20,
      limit: 2,
    }),
  ],
  controllers: [AppController],
  providers: [
    {
      provide: APP_INTERCEPTOR,
      useClass: LoadingTimeInterceptor,
    },
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
    AppService,
  ],
})
export class AppModule {}
