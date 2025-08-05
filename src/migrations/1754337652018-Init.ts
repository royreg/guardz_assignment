import { MigrationInterface, QueryRunner } from 'typeorm';

export class Init1754337652018 implements MigrationInterface {
  name = 'Init1754337652018';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "url" ("id" SERIAL NOT NULL, "href" character varying NOT NULL, "content" text NOT NULL, CONSTRAINT "PK_7421088122ee64b55556dfc3a91" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "url_group" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, CONSTRAINT "PK_7913c095536051f6657066a1270" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "url_group_urls_url" ("urlGroupId" integer NOT NULL, "urlId" integer NOT NULL, CONSTRAINT "PK_73a7e524d7a51f983d633385de5" PRIMARY KEY ("urlGroupId", "urlId"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_9ae1da9f0977825fbe6f7387ed" ON "url_group_urls_url" ("urlGroupId") `,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_6451fffde48908f4860222fc06" ON "url_group_urls_url" ("urlId") `,
    );
    await queryRunner.query(
      `ALTER TABLE "url_group_urls_url" ADD CONSTRAINT "FK_9ae1da9f0977825fbe6f7387ed6" FOREIGN KEY ("urlGroupId") REFERENCES "url_group"("id") ON DELETE CASCADE ON UPDATE CASCADE`,
    );
    await queryRunner.query(
      `ALTER TABLE "url_group_urls_url" ADD CONSTRAINT "FK_6451fffde48908f4860222fc065" FOREIGN KEY ("urlId") REFERENCES "url"("id") ON DELETE CASCADE ON UPDATE CASCADE`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "url_group_urls_url" DROP CONSTRAINT "FK_6451fffde48908f4860222fc065"`,
    );
    await queryRunner.query(
      `ALTER TABLE "url_group_urls_url" DROP CONSTRAINT "FK_9ae1da9f0977825fbe6f7387ed6"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_6451fffde48908f4860222fc06"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_9ae1da9f0977825fbe6f7387ed"`,
    );
    await queryRunner.query(`DROP TABLE "url_group_urls_url"`);
    await queryRunner.query(`DROP TABLE "url_group"`);
    await queryRunner.query(`DROP TABLE "url"`);
  }
}
