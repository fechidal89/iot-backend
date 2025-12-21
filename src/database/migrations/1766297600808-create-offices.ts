import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateOffices1766297600808 implements MigrationInterface {
    name = 'CreateOffices1766297600808'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "office" ("id" character(26) NOT NULL, "name" character varying(255) NOT NULL, "reference" character varying(255), "capacity" integer NOT NULL, "description" text, "siteId" character(26) NOT NULL, CONSTRAINT "PK_200185316ba169fda17e3b6ba00" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "office" ADD CONSTRAINT "FK_595e8fd4b7b1ca7c38c8fce28fa" FOREIGN KEY ("siteId") REFERENCES "site"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "office" DROP CONSTRAINT "FK_595e8fd4b7b1ca7c38c8fce28fa"`);
        await queryRunner.query(`DROP TABLE "office"`);
    }

}
