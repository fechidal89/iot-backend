import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './database/database.module';
import { SitesModule } from './sites/sites.module';

@Module({
  imports: [DatabaseModule, SitesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
