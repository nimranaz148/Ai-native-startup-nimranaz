// These three tests use the real Neon database (made-up rows) as the toolkit_worker role.
import { env, exports } from "cloudflare:workers";
import { expect, it } from "vite-plus/test";
import { readNotes } from "../src/notes.ts";

it("a query as company A returns only A's rows", async () => {
	const rows = await readNotes(env.DATABASE_URL, "alpha-books");
	expect(rows.length).toBe(2);
	expect(rows.every((row) => row.company_id === "alpha-books")).toBe(true);
});

it("a query as A that filters for company B returns nothing", async () => {
	expect(await readNotes(env.DATABASE_URL, "alpha-books", "beta-traders")).toEqual([]);
});

it("a query with no company set returns nothing, not everything", async () => {
	expect(await readNotes(env.DATABASE_URL, null)).toEqual([]);
});

it("/rows reads as the company in the test header", async () => {
	const response = await exports.default.fetch("https://example.com/rows", {
		headers: { "x-test-company": "beta-traders" },
	});
	const data = (await response.json()) as { rows: { company_id: string }[] };
	expect(data.rows.map((row) => row.company_id)).toEqual(["beta-traders"]);
});
