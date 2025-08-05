import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Url } from './url.entity';
import { Repository } from 'typeorm';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class ScrapingService {
  constructor(private readonly httpService: HttpService) {}

  async scrapeUrl(url: string): Promise<string> {
    try {
      const res = await firstValueFrom(
        this.httpService.get(url, { responseType: 'text' }),
      );
      return res.data;
    } catch (error) {
      throw new Error(`Failed to scrape URL: ${error.message}`);
    }
  }
}
