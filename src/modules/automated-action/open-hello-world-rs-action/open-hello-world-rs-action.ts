import { Inject, Injectable } from '@nestjs/common';
import { BrowserContext, Page } from 'playwright';
import { AutomatedAction } from '../automated-action';

Injectable();
export class OpenHelloWorldRsAction implements AutomatedAction {
  constructor(
    @Inject('BROWSER_CONTEXT') private readonly browser: BrowserContext,
  ) {}

  async execute(parameters: any = null): Promise<any> {
    const page: Page = await this.browser.newPage();

    await page.goto('https://www.helloworld.rs/oglasi-za-posao', {
      waitUntil: 'domcontentloaded',
    });

    const html: string = await page.content();

    console.log(html);

    await this.browser.close();
  }
}
