import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { FavouritesModule } from './favourites/favourites.module';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { LoadingTimeInterceptor } from './loading.time.interceptor';
import { AddAdvModule } from './add_adv/add_adv.module';
import { DisplayModule } from './display/display.module';
import { FirstFlatModule } from './first_flat/first_flat.module';
import { FlatsListModule } from './flats_list/flats_list.module';
import { LogPageModule } from './log_page/log_page.module';
import { MortgageFindModule } from './mortgage_find/mortgage_find.module';
import { MyAdvertisementsModule } from './my_advertisements/my_advertisements.module';
import { SecondFlatModule } from './second_flat/second_flat.module';

@Module({
  imports: [
    AddAdvModule,
    DisplayModule,
    FirstFlatModule,
    FlatsListModule,
    LogPageModule,
    MortgageFindModule,
    MyAdvertisementsModule,
    SecondFlatModule,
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
