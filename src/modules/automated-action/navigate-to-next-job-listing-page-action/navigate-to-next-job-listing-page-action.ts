import { Locator, Page } from 'playwright';
import { AutomatedAction } from '../automated-action';
import * as cheerio from 'cheerio';
import { Injectable } from '@nestjs/common';
import { AutomatedActionResult } from '../enums/automated-action-result';

Injectable();
export class NavigateToNextJobListingPageAction implements AutomatedAction {
  async execute(parameters: any): Promise<AutomatedActionResult> {
    let page: Page = parameters.page;
    let pagination: Locator = page.locator('div.pagination');
    await pagination.scrollIntoViewIfNeeded();

    let html: string = await pagination.innerHTML();

    const $ = cheerio.load(html);

    let currentPage: number = Number(
      $('span.pagination-new-design.current').text(),
    );
    let nextPage: number = currentPage + 1;

    let nextPageLocator: Locator = page
      .locator('div.pagination a')
      .getByText(nextPage.toString());

    if ((await nextPageLocator.count()) > 0) {
      await nextPageLocator.click();
      return AutomatedActionResult.ActionFinishedSuccessfully;
    } else {
      // No more page left
      return AutomatedActionResult.ActionFinishedWithoutEffect;
    }
  }
}
