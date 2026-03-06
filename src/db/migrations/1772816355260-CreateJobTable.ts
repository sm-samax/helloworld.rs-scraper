import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateJobTable1772816355260 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    queryRunner.query(`
            CREATE TABLE Job (
                job_id INTEGER PRIMARY KEY,
                company_id INTEGER NOT NULL,
                external_id INTEGER,
                title TEXT,
                job_link TEXT,
                apply_link TEXT,
                location TEXT,
                tags TEXT,
                seniority TEXT,
                deadline_date TEXT,
                created_date TEXT,
                description TEXT,
                active INTEGER,
                FOREIGN KEY (company_id) REFERENCES Company(company_id) ON DELETE CASCADE
                );
            `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    queryRunner.query(`DROP TABLE Job`);
  }
}
