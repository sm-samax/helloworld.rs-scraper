import { Injectable } from '@nestjs/common';
import { AbstractAutomatedAction } from '../abstract-automated-action';
import { ActionResult } from '../action-result/action-result';
import { Page } from 'playwright';
import { ActionResultStatus } from '../enums/action-result-status';
import * as cheerio from 'cheerio';
import { JobPageJobDto } from 'src/modules/job/dto/job-page-job.dto';
import { JobListingPageJobDto } from 'src/modules/job/dto/job-listing-page-job.dto';

@Injectable()
export class ScrapeJobPageAction extends AbstractAutomatedAction {
  protected async executeImpl(parameters: any): Promise<ActionResult> {
    let page: Page = parameters.page;
    let jobListingPageJob: JobListingPageJobDto = parameters.job;

    await page.goto(jobListingPageJob.jobLink, {
      waitUntil: 'domcontentloaded',
    });

    const $ = cheerio.load(await page.content());

    let jobPageJob: JobPageJobDto = {
      externalId: Number(jobListingPageJob.externalId) || 0,
      title: jobListingPageJob.title,
      location: jobListingPageJob.location,
      tags: jobListingPageJob.location,
      seniority: jobListingPageJob.seniority,
      deadlineDate: jobListingPageJob.deadlineDate || '',
      applyLink: $('a.__ec-job-apply-button').attr('href') || '',
      description: $('div.__job-content ').html() || '',
    };

    console.log(jobPageJob);

    return new ActionResult(ActionResultStatus.ActionFinishedSuccessfully);
  }
}
