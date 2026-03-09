import { Inject, Injectable } from '@nestjs/common';
import { Browser, Page } from 'playwright';

@Injectable()
export class ScraperService {
  constructor(@Inject('BROWSER') private readonly browser: Browser) {}

  public async scrape(): Promise<void> {
    const page: Page = await this.browser.newPage();

    await page.goto('https://www.helloworld.rs/oglasi-za-posao', {
      waitUntil: 'domcontentloaded',
    });

    const html: string = await page.content();

    console.log(html);

    await this.browser.close();
  }
}
