import { Injectable } from '@nestjs/common';
import { UrlGroup } from './urlgroup.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Url } from './url.entity';
import { ScrapingService } from './scraping.service';
import { UrlService } from './url.service';


@Injectable()
export class UrlGroupService {
		constructor(
				@InjectRepository(UrlGroup)
				private readonly urGrouplRepo: Repository<UrlGroup>,
				private readonly urlService: UrlService
		) {}

	async createUrlGroup(name: string, urls: Url[]) {
		const urlGroup = this.urGrouplRepo.create({ name });
		urlGroup.urls = urls; 
		return this.urGrouplRepo.save(urlGroup);
	}
	
	async findUrlGroupByName(name: string): Promise<UrlGroup | null> {
		return this.urGrouplRepo.findOne({ where: { name }, relations: ['urls'] });
	}
	
	async collectAndPersistGroup(urls: string[], groupKey: string): Promise<UrlGroup> {
		const createdUrls = await this.urlService.createUrls(urls);
		const urlGroup = this.urGrouplRepo.create({ name: groupKey, urls: createdUrls });
		return this.urGrouplRepo.save(urlGroup);
	}
			
}
