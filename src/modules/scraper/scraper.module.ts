import { Module } from '@nestjs/common';
import { ScraperService } from './scraper.service';
import { AutomatedActionModule } from '../automated-action/automated-action.module';

@Module({
  providers: [ScraperService],
  imports: [AutomatedActionModule],
})
export class ScraperModule {}
