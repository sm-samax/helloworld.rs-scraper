import { Inject, Injectable } from '@nestjs/common';
import { BrowserContext, Page } from 'playwright';
import { AutomatedAction } from '../automated-action';

@Injectable()
export class SetSearchFiltersAction implements AutomatedAction {
  constructor() {}

  async execute(parameters: any): Promise<any> {
    let page: Page = parameters.page;
    await page.goto(
      'https://www.helloworld.rs/oglasi-za-posao/programiranje?senioritet%5B0%5D=2&senioritet%5B1%5D=3&cat=282%2C277%2C563%2C308',
      { waitUntil: 'domcontentloaded' },
    );
  }
}
