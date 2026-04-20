import { ScrapeJobPageAction } from './scrape-job-page-action';
import { JobListingPageJobDto } from 'src/modules/job/dto/job-listing-page-job.dto';
import { Browser, firefox, Page } from 'playwright';

describe('Scrape job page action', () => {
  let browser: Browser;

  it('Should scrape', async () => {
    const scrapeJobPageAction: ScrapeJobPageAction = new ScrapeJobPageAction();
    browser = await firefox.launch();

    const page: Page = await browser.newPage();

    let data: JobListingPageJobDto = {
      externalId: '716539',
      title: 'Minecraft Add-On Developer',
      companyName: 'GoE Craft',
      jobLink:
        'https://helloworld.rs/posao/Minecraft-Add-On-Developer/GoE-Craft/716539',
      location: 'Rad od kuće',
      deadlineDate: '25.03.2026.',
      tags: ['JavaScript'],
      seniority: 'intermediate',
    };

    await scrapeJobPageAction.execute({ page: page, job: data });
  }, 10000);

  afterAll(async () => {
    if (browser) {
      await browser.close();
    }
  });
});
