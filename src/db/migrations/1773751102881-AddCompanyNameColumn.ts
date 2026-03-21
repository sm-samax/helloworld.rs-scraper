import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddCompanyNameColumn1773751102881 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    queryRunner.query(`ALTER TABLE Company ADD COLUMN name TEXT`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    queryRunner.query(`ALTER TABLE Company DROP COLUMN name`);
  }
}
