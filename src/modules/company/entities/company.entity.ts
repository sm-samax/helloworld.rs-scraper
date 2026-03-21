import { Job } from 'src/modules/job/entities/job.entity';
import { Column, Entity, OneToMany, PrimaryColumn } from 'typeorm';

@Entity('Company')
export class Company {
  @PrimaryColumn({ generated: 'increment' })
  companyId: number;

  @Column('text', { name: 'name', nullable: false })
  name: string;

  @Column('text', { name: 'company_link', nullable: true })
  companyLink: string | null;

  @Column('integer', { name: 'external_id', nullable: true })
  externalId: number | null;

  @Column('text', { name: 'company_external_link', nullable: true })
  companyExternalLink: string | null;

  @Column('text', { name: 'tech_stack', nullable: true })
  techStack: string | null;

  @Column('real', { name: 'stars', nullable: true })
  stars: number | null;

  @Column('text', { name: 'description', nullable: true })
  description: string | null;

  @Column('integer', { name: 'feedback_count', nullable: true })
  feedbackCount: number | null;

  @Column('real', { name: 'salary_max', nullable: true })
  salaryMax: number | null;

  @Column('real', { name: 'salary_min', nullable: true })
  salaryMin: number | null;

  @Column('real', { name: 'salary_average', nullable: true })
  salaryAverage: number | null;

  @Column('real', { name: 'salary_standard_deviation', nullable: true })
  salaryStandardDeviation: number | null;

  @Column('integer', { name: 'salary_count', nullable: true })
  salaryCount: number | null;

  @Column('text', { name: 'last_sync_date', nullable: true })
  lastSyncDate: string | null;

  @Column('integer', { name: 'active', nullable: true })
  active: number | null;

  @OneToMany(() => Job, (job) => job.company)
  jobs: Job[];
}
