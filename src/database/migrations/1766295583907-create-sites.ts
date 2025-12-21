import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateSites1766295583907 implements MigrationInterface {
    name = 'CreateSites1766295583907'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "site" ("id" character(26) NOT NULL, "name" character varying(255) NOT NULL, "location" geometry(Point,4326), CONSTRAINT "PK_635c0eeabda8862d5b0237b42b4" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "site"`);
    }

}
