import { Injectable } from '@nestjs/common';
import { AutomatedAction } from '../automated-action';
import { Page } from 'playwright';
import * as cheerio from 'cheerio';
import { JobListingPageJobDto } from 'src/modules/job/dto/job-listing-page-job.dto';

Injectable();
export class ScrapeJobListingPageAction implements AutomatedAction {
  async execute(parameters: any): Promise<JobListingPageJobDto[]> {
    let page: Page = parameters.page;
    const $ = cheerio.load(await page.content());

    const jobs: JobListingPageJobDto[] = [];

    $('a.__ga4_job_title').each((i, el) => {
      const card = $(el).closest('div.relative');

      const job: JobListingPageJobDto = {
        externalId: $(el).attr('data-job-id'),
        title: $(el).text().trim(),
        companyName: card.find('h4 a').text().trim(),
        jobLink: $(el).attr('href'),
        location: card.find('.la-map-marker').parent().find('p').text().trim(),
        deadlineDate: card.find('.la-clock').parent().find('p').text().trim(),
        tags: card
          .find('.jobtag')
          .map((i, t) => $(t).text().trim())
          .get(),
      };

      jobs.push(job);
    });

    return jobs;
  }
}
