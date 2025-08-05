import { Module } from '@nestjs/common';
import { UrlGroupController } from './url-group.controller';
import { ScrapingService } from './scraping.service';
import { HttpModule } from '@nestjs/axios';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Url } from './url.entity';
import { UrlGroup } from './urlgroup.entity';
import { UrlGroupService } from './url-group.service';
import { UrlService } from './url.service';

@Module({
  imports: [HttpModule, TypeOrmModule.forFeature([Url, UrlGroup])],
  controllers: [UrlGroupController],
  providers: [ScrapingService, UrlGroupService, UrlService],
})
export class UrlGroupModule {}
