import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ScrapingService } from './scraping.service';
import { UrlGroupService } from './url-group.service';

@Controller('url-group')
export class UrlGroupController {
	constructor(private readonly urlGroupService: UrlGroupService) {}
	

	@Get(":groupName")
	getAll(@Param('groupName') groupName: string) {
	return this.urlGroupService.findUrlGroupByName(groupName);
	}

	@Post(":groupName")
	create(@Body() body: { urls: string[] },@Param('groupName') groupName: string) {
	return this.urlGroupService.collectAndPersistGroup(body.urls, groupName);
	}
}
