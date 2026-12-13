import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddOrganizationIdToUsers1797154803262 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `ALTER TABLE "users" ADD "organization_id" uuid`,
        );
        await queryRunner.query(
            `ALTER TABLE "users" ADD CONSTRAINT "FK_users_organization_id" FOREIGN KEY ("organization_id") REFERENCES "organizations"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `ALTER TABLE "users" DROP CONSTRAINT "FK_users_organization_id"`,
        );
        await queryRunner.query(
            `ALTER TABLE "users" DROP COLUMN "organization_id"`,
        );
    }
}
