import { BookingsModule } from './bookings/bookings.module';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module';
import { Module } from '@nestjs/common';
import { OfficesModule } from './offices/offices.module';
import { SitesModule } from './sites/sites.module';

@Module({
  imports: [
    DatabaseModule,
    SitesModule,
    OfficesModule,
    BookingsModule,
    ConfigModule.forRoot({
      isGlobal: true,
    })
  ]
})
export class AppModule {}
