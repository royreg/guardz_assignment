import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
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
    private readonly urlService: UrlService,
  ) {}

  async listAll() {
    return this.urGrouplRepo.find({
      relations: ['urls'],
    });
  }
  async createUrlGroup(name: string, urls: Url[]) {
    let group = await this.urGrouplRepo.findOne({ where: { name } });
    if (group) {
      throw new BadRequestException(
        `UrlGroup with name ${name} already exists`,
      );
    }
    const urlGroup = this.urGrouplRepo.create({ name });
    urlGroup.urls = urls;
    return this.urGrouplRepo.save(urlGroup);
  }

  async findUrlGroupByName(name: string): Promise<UrlGroup | null> {
    const res = await this.urGrouplRepo.findOne({
      where: { name },
      relations: ['urls'],
    });
    if (!res) {
      throw new NotFoundException(`UrlGroup with name ${name} not found`);
    }
    return res;
  }

  async collectAndPersistGroup(
    urls: string[],
    groupKey: string,
  ): Promise<UrlGroup> {
    const createdUrls = await this.urlService.createUrls(urls);
    return this.createUrlGroup(groupKey, createdUrls);
  }
}
