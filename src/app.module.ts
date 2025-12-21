import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './database/database.module';
import { SitesModule } from './sites/sites.module';
import { OfficesModule } from './offices/offices.module';
import { BookingsModule } from './bookings/bookings.module';

@Module({
  imports: [DatabaseModule, SitesModule, OfficesModule, BookingsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
