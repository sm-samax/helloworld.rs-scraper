import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ScraperService } from './modules/scraper/scraper.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const scraper: ScraperService = app.get(ScraperService);
  await scraper.scrape();
}
bootstrap();
