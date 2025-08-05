import { Injectable } from '@nestjs/common';
import { In, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Url } from './url.entity';
import { ScrapingService } from './scraping.service';

@Injectable()
export class UrlService {
  constructor(
    @InjectRepository(Url)
    private readonly urllRepo: Repository<Url>,
    private readonly scrapingService: ScrapingService,
  ) {}

  async createUrl(url: string): Promise<Url> {
    const scrapedData = await this.scrapingService.scrapeUrl(url);
    const newUrl = this.urllRepo.create({ href: url, content: scrapedData });
    return this.urllRepo.save(newUrl);
  }

  async findUrlByHref(href: string): Promise<Url | null> {
    return this.urllRepo.findOne({ where: { href } });
  }

  async createUrls(urls: string[]): Promise<Url[]> {
    const existingUrls = await this.urllRepo.find({
      where: { href: In(urls) },
    });
    const urlToFetch = urls.filter(
      (url) => !existingUrls.some((existingUrl) => existingUrl.href === url),
    );
    const urlEntities = await Promise.all(
      urlToFetch.map(async (url) => {
        const scrapedData = await this.scrapingService.scrapeUrl(url);
        return this.urllRepo.create({ href: url, content: scrapedData });
      }),
    );
    const newSavedUrls = await this.urllRepo.save(urlEntities);
    return [...existingUrls, ...newSavedUrls];
  }
}
