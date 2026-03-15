import { Inject, Injectable } from '@nestjs/common';
import { BrowserContext, Page } from 'playwright';
import { AutomatedAction } from '../automated-action';
import { SetSearchFiltersAction } from '../set-search-filters-action/set-search-filters-action';
import { ScrapeJobListingPageAction } from '../scrape-job-listing-page-action/scrape-job-listing-page-action';
import { JobListingPageJobDto } from 'src/modules/job/dto/job-listing-page-job.dto';
import { NavigateToNextJobListingPageAction } from '../navigate-to-next-job-listing-page-action/navigate-to-next-job-listing-page-action';
import { AutomatedActionResult } from '../enums/automated-action-result';

Injectable();
export class OpenHelloWorldRsAction implements AutomatedAction {
  constructor(
    @Inject('BROWSER_CONTEXT') private readonly browser: BrowserContext,
    private readonly setSearchFiltersAction: SetSearchFiltersAction,
    private readonly scrapeJobListingPageAction: ScrapeJobListingPageAction,
    private readonly navigateToNextJobListingPageAction: NavigateToNextJobListingPageAction,
  ) {}

  async execute(parameters: any = null): Promise<any> {
    const page: Page = await this.browser.newPage();

    await page.goto('https://www.helloworld.rs/oglasi-za-posao', {
      waitUntil: 'domcontentloaded',
    });

    // set job listing filters to narrow down the result
    await this.setSearchFiltersAction.execute({ page: page });

    let navigatedToJobListingPage: AutomatedActionResult =
      AutomatedActionResult.ActionFinishedSuccessfully;

    while (
      navigatedToJobListingPage ==
      AutomatedActionResult.ActionFinishedSuccessfully
    ) {
      // extract the job listings for further operation
      let jobListings: JobListingPageJobDto[] =
        await this.scrapeJobListingPageAction.execute({ page: page });

      // list out jobs with remote location
      for (let i = 0; i < jobListings.length; i++) {
        if (jobListings[i].location?.includes('Rad od kuće')) {
          console.log(jobListings[i]);
        }
      }

      navigatedToJobListingPage =
        await this.navigateToNextJobListingPageAction.execute({ page: page });
    }

    await this.browser.close();
  }
}
