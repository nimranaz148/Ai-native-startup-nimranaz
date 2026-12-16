// Writing across the wall. Runs as toolkit_worker against the real database (made-up rows).
import { neon } from "@neondatabase/serverless";
import { env } from "cloudflare:workers";
import { expect, it } from "vite-plus/test";
import { readNotes } from "../src/notes.ts";

// Runs one statement as a company, inside the same kind of transaction /rows uses.
async function asCompany(company: string, statement: string) {
	const sql = neon(env.DATABASE_URL);
	const [, rows] = await sql.transaction([
		sql`SELECT set_config('app.company_id', ${company}, true)`,
		sql.query(statement),
	]);
	return rows as { company_id: string }[];
}

// The control: without it, the refusals below could come from a missing privilege.
it("company A can write its own row", async () => {
	const sql = neon(env.DATABASE_URL);
	const [, inserted] = await sql.transaction([
		sql`SELECT set_config('app.company_id', 'alpha-books', true)`,
		sql`INSERT INTO notes (company_id, body) VALUES ('alpha-books', 'temporary') RETURNING company_id`,
		sql`DELETE FROM notes WHERE body = 'temporary'`,
	]);
	expect(inserted).toEqual([{ company_id: "alpha-books" }]);
});

it("company A cannot insert a row for company B", async () => {
	await expect(
		asCompany("alpha-books", "INSERT INTO notes (company_id, body) VALUES ('beta-traders', 'planted')"),
	).rejects.toThrow(/row-level security/);
});

it("company A cannot move its own row to company B", async () => {
	await expect(
		asCompany("alpha-books", "UPDATE notes SET company_id = 'beta-traders' WHERE body = 'alpha: made-up note 1'"),
	).rejects.toThrow(/row-level security/);
});

it("company A cannot change or delete company B's rows", async () => {
	expect(
		await asCompany("alpha-books", "UPDATE notes SET body = 'changed' WHERE company_id = 'beta-traders' RETURNING company_id"),
	).toEqual([]);
	expect(
		await asCompany("alpha-books", "DELETE FROM notes WHERE company_id = 'beta-traders' RETURNING company_id"),
	).toEqual([]);
	expect((await readNotes(env.DATABASE_URL, "beta-traders")).map((row) => row.body)).toEqual([
		"beta: made-up note 1",
	]);
});
