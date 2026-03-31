import { Inject, Injectable } from '@nestjs/common';
import { BrowserContext, Page } from 'playwright';
import { AutomatedAction } from '../automated-action';
import { SetSearchFiltersAction } from '../set-search-filters-action/set-search-filters-action';
import { ScrapeJobListingPageAction } from '../scrape-job-listing-page-action/scrape-job-listing-page-action';
import { JobListingPageJobDto } from 'src/modules/job/dto/job-listing-page-job.dto';
import { NavigateToNextJobListingPageAction } from '../navigate-to-next-job-listing-page-action/navigate-to-next-job-listing-page-action';
import { ActionResultStatus } from '../enums/action-result-status';
import { AbstractAutomatedAction } from '../abstract-automated-action';
import { ActionResult } from '../action-result/action-result';
import { ScrapeJobPageAction } from '../scrape-job-page-action/scrape-job-page-action';

Injectable();
export class OpenHelloWorldRsAction extends AbstractAutomatedAction {
  constructor(
    @Inject('BROWSER_CONTEXT') private readonly browser: BrowserContext,
    private readonly setSearchFiltersAction: SetSearchFiltersAction,
    private readonly scrapeJobListingPageAction: ScrapeJobListingPageAction,
    private readonly navigateToNextJobListingPageAction: NavigateToNextJobListingPageAction,
    private readonly scrapeJobPageAction: ScrapeJobPageAction,
  ) {
    super();
  }

  protected async executeImpl(parameters: any = null): Promise<any> {
    const page: Page = await this.browser.newPage();
    const secondaryPage: Page = await this.browser.newPage();

    await page.goto('https://www.helloworld.rs/oglasi-za-posao', {
      waitUntil: 'domcontentloaded',
    });

    // set job listing filters to narrow down the result
    await this.setSearchFiltersAction.execute({ page: page });

    let navigationResult: ActionResult | null = null;
    let currentPage: number = 1;

    do {
      // extract the job listings for further operation
      let jobListings: JobListingPageJobDto[] = (
        await this.scrapeJobListingPageAction.execute({ page: page })
      ).data;

      // list out jobs with remote location
      for (let i = 0; i < jobListings.length; i++) {
        if (jobListings[i].location?.includes('Rad od kuće')) {
          // extract the full job description as well
          await this.scrapeJobPageAction.execute({
            page: secondaryPage,
            job: jobListings[i],
          });
        }
      }

      navigationResult = await this.navigateToNextJobListingPageAction.execute({
        page: page,
      });

      currentPage = navigationResult.data;
    } while (
      navigationResult &&
      navigationResult.actionResultStatus ==
        ActionResultStatus.ActionFinishedSuccessfully
    );

    await this.browser.close();
  }

  protected async handleError(error: any): Promise<ActionResult> {
    await this.browser.close();
    return super.handleError(error);
  }
}
