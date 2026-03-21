import { Module } from '@nestjs/common';
import { BrowserModule } from '../browser/browser.module';
import { OpenHelloWorldRsAction } from './open-hello-world-rs-action/open-hello-world-rs-action';
import { QuitBrowserAction } from './quit-browser-action/quit-browser-action';
import { SetSearchFiltersAction } from './set-search-filters-action/set-search-filters-action';
import { ScrapeJobListingPageAction } from './scrape-job-listing-page-action/scrape-job-listing-page-action';
import { JobModule } from '../job/job.module';
import { NavigateToNextJobListingPageAction } from './navigate-to-next-job-listing-page-action/navigate-to-next-job-listing-page-action';
import { ScrapeJobPageAction } from './scrape-job-page-action/scrape-job-page-action';

@Module({
  imports: [BrowserModule, JobModule],
  providers: [
    OpenHelloWorldRsAction,
    QuitBrowserAction,
    SetSearchFiltersAction,
    ScrapeJobListingPageAction,
    NavigateToNextJobListingPageAction,
    ScrapeJobPageAction,
  ],
  exports: [
    OpenHelloWorldRsAction,
    QuitBrowserAction,
    SetSearchFiltersAction,
    ScrapeJobListingPageAction,
    NavigateToNextJobListingPageAction,
    ScrapeJobPageAction,
  ],
})
export class AutomatedActionModule {}
