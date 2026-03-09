import { Module } from '@nestjs/common';
import { ScraperService } from './scraper.service';
import { BrowserModule } from '../browser/browser.module';

@Module({
  providers: [ScraperService],
  imports: [BrowserModule],
})
export class ScraperModule {}
