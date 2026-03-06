import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateCompanyTable1772816323153 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    queryRunner.query(`CREATE TABLE Company (
        company_id INTEGER PRIMARY KEY,
        company_link TEXT,
        external_id INTEGER,
        company_external_link TEXT,
        tech_stack TEXT,
        stars REAL,
        description TEXT,
        feedback_count INTEGER,
        salary_max REAL,
        salary_min REAL,
        salary_average REAL,
        salary_standard_deviation REAL,
        salary_count INTEGER,
        last_sync_date TEXT,
        active INTEGER);`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    queryRunner.query(`DROP TABLE Company`);
  }
}
