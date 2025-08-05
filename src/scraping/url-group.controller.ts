import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ScrapingService } from './scraping.service';
import { UrlGroupService } from './url-group.service';
import { UrlGroupDto } from './dto/url-group.dto';

@Controller('url-groups')
export class UrlGroupController {
  constructor(private readonly urlGroupService: UrlGroupService) {}

  @Get(':groupName')
  get(@Param('groupName') groupName: string) {
    return this.urlGroupService.findUrlGroupByName(groupName);
  }

  @Get()
  getAll() {
    return this.urlGroupService.listAll();
  }

  @Post(':groupName')
  create(@Body() body: UrlGroupDto, @Param('groupName') groupName: string) {
    return this.urlGroupService.collectAndPersistGroup(body.urls, groupName);
  }
}
