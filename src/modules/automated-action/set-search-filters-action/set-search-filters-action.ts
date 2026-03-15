import { Injectable } from '@nestjs/common';
import { AbstractAutomatedAction } from '../abstract-automated-action';
import { Page } from 'playwright';

@Injectable()
export class SetSearchFiltersAction extends AbstractAutomatedAction {
  protected async executeImpl(parameters: any): Promise<any> {
    let page: Page = parameters.page;
    await page.goto(
      'https://www.helloworld.rs/oglasi-za-posao/programiranje?senioritet%5B0%5D=2&senioritet%5B1%5D=3&cat=282%2C277%2C563%2C308',
      { waitUntil: 'domcontentloaded' },
    );
  }
}
