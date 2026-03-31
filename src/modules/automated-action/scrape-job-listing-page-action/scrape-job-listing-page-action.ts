import { Injectable } from '@nestjs/common';
import { Page } from 'playwright';
import * as cheerio from 'cheerio';
import { JobListingPageJobDto } from 'src/modules/job/dto/job-listing-page-job.dto';
import { AbstractAutomatedAction } from '../abstract-automated-action';
import { ActionResult } from '../action-result/action-result';
import { ActionResultStatus } from '../enums/action-result-status';

Injectable();
export class ScrapeJobListingPageAction extends AbstractAutomatedAction {
  protected async executeImpl(parameters: any): Promise<ActionResult> {
    let page: Page = parameters.page;
    const $ = cheerio.load(await page.content());

    const jobs: JobListingPageJobDto[] = [];

    $('a.__ga4_job_title').each((i, el) => {
      const card = $(el).closest('div.relative');

      const job: JobListingPageJobDto = {
        externalId: $(el).attr('data-job-id') || '0',
        title: $(el).text().trim(),
        companyName: card.find('h4 a').text().trim(),
        jobLink: this.prepareJobLink($(el).attr('href')),
        location: card.find('.la-map-marker').parent().find('p').text().trim(),
        deadlineDate: card.find('.la-clock').parent().find('p').text().trim(),
        tags: card
          .find('.jobtag')
          .map((i, t) => $(t).text().trim())
          .get(),
        seniority: card.find('button.__quick_senioritet').text().trim(),
      };

      jobs.push(job);
    });

    return new ActionResult(
      ActionResultStatus.ActionFinishedSuccessfully,
      jobs,
    );
  }

  private prepareJobLink(link: string | undefined): string {
    if (!link) return '';

    return 'https://helloworld.rs' + link.substring(0, link.indexOf('?'));
  }
}
