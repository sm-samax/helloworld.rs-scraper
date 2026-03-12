import { Inject, Injectable } from '@nestjs/common';
import { BrowserContext, Page } from 'playwright';
import { AutomatedAction } from '../automated-action';
import { SetSearchFiltersAction } from '../set-search-filters-action/set-search-filters-action';
import { ScrapeJobListingPageAction } from '../scrape-job-listing-page-action/scrape-job-listing-page-action';
import { JobListingPageJobDto } from 'src/modules/job/dto/job-listing-page-job.dto';

Injectable();
export class OpenHelloWorldRsAction implements AutomatedAction {
  constructor(
    @Inject('BROWSER_CONTEXT') private readonly browser: BrowserContext,
    private readonly setSearchFiltersAction: SetSearchFiltersAction,
    private readonly scrapeJobListingPageAction: ScrapeJobListingPageAction,
  ) {}

  async execute(parameters: any = null): Promise<any> {
    const page: Page = await this.browser.newPage();

    await page.goto('https://www.helloworld.rs/oglasi-za-posao', {
      waitUntil: 'domcontentloaded',
    });

    // set job listing filters to narrow down the result
    await this.setSearchFiltersAction.execute({ page: page });

    // extract the job listings for further operation
    let jobListings: JobListingPageJobDto[] =
      await this.scrapeJobListingPageAction.execute({ page: page });

    // list out jobs with remote location
    for (let i = 0; i < jobListings.length; i++) {
      if (jobListings[i].location?.includes('Rad od kuće')) {
        console.log(jobListings[i]);
      }
    }

    await this.browser.close();
  }
}
