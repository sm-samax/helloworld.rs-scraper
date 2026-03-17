import { Locator, Page } from 'playwright';
import * as cheerio from 'cheerio';
import { Injectable } from '@nestjs/common';
import { ActionResultStatus } from '../enums/action-result-status';
import { AbstractAutomatedAction } from '../abstract-automated-action';
import { ActionResult } from '../action-result/action-result';

Injectable();
export class NavigateToNextJobListingPageAction extends AbstractAutomatedAction {
  protected async executeImpl(parameters: any): Promise<ActionResult> {
    let page: Page = parameters.page;

    // this is neccessary to make sure the page was fully loaded
    await page.waitForTimeout(
      Number(process.env.LOADING_BUFFER_TIMEOUT) || 2000,
    );

    let pagination: Locator = page.locator('div.pagination').first();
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
      return new ActionResult(
        ActionResultStatus.ActionFinishedSuccessfully,
        nextPage,
      );
    } else {
      // No more page left
      return new ActionResult(
        ActionResultStatus.ActionFinishedWithoutEffect,
        -1,
      );
    }
  }
}
