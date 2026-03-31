export class JobPageJobDto {
  externalId: number;
  title: string;
  applyLink: string;
  location: string;
  tags: string[];
  seniority: string;
  deadlineDate: string;
  createdDate?: string;
  description: string;
}
