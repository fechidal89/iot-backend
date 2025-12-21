import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateBookings1766330885914 implements MigrationInterface {
    name = 'CreateBookings1766330885914'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "booking" ("id" character(26) NOT NULL, "email" character varying(255) NOT NULL, "bookingDate" date NOT NULL, "startTime" TIMESTAMP NOT NULL, "endTime" TIMESTAMP NOT NULL, "officeId" character(26) NOT NULL, CONSTRAINT "PK_49171efc69702ed84c812f33540" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "booking" ADD CONSTRAINT "FK_037ee5e1f7ed8461e5d8d5ca580" FOREIGN KEY ("officeId") REFERENCES "office"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "booking" DROP CONSTRAINT "FK_037ee5e1f7ed8461e5d8d5ca580"`);
        await queryRunner.query(`DROP TABLE "booking"`);
    }

}
