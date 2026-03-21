export class JobListingPageJobDto {
  externalId: string;
  title: string;
  companyName: string;
  location: string;
  tags: string[];
  jobLink: string;
  deadlineDate: string | null;
  seniority: string;
}
