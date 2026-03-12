import { Company } from 'src/modules/company/entities/company.entity';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryColumn } from 'typeorm';

@Entity('Job')
export class Job {
  @PrimaryColumn({ generated: 'increment' })
  jobId: number;

  @Column('integer', { name: 'external_id', nullable: true })
  externalId: number | null;

  @Column('text', { name: 'title', nullable: true })
  title: string | null;

  @Column('text', { name: 'job_link', nullable: true })
  jobLink: string | null;

  @Column('text', { name: 'apply_link', nullable: true })
  applyLink: string | null;

  @Column('text', { name: 'location', nullable: true })
  location: string | null;

  @Column('text', { name: 'tags', nullable: true })
  tags: string | null;

  @Column('text', { name: 'seniority', nullable: true })
  seniority: string | null;

  @Column('text', { name: 'deadline_date', nullable: true })
  deadlineDate: string | null;

  @Column('text', { name: 'created_date', nullable: true })
  createdDate: string | null;

  @Column('text', { name: 'description', nullable: true })
  description: string | null;

  @Column('integer', { name: 'active', nullable: true })
  active: number | null;

  @ManyToOne(() => Company, (company) => company.jobs, { onDelete: 'CASCADE' })
  @JoinColumn([{ name: 'company_id', referencedColumnName: 'companyId' }])
  company: Company;
}
