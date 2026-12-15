import { neon } from "@neondatabase/serverless";

export interface Note {
	company_id: string;
	body: string;
}

// Reads notes inside ONE transaction: first the company is set, then the rows are read.
// The third argument of set_config (true) means "only until this transaction ends", so the
// setting cannot leak into another request.
//
// company = null means "nobody set a company". alsoFilterFor is what a caller *asks* for,
// which the tests use to prove that asking for another company's rows gets nothing.
export async function readNotes(
	databaseUrl: string,
	company: string | null,
	alsoFilterFor?: string,
): Promise<Note[]> {
	const sql = neon(databaseUrl);
	const select =
		alsoFilterFor === undefined
			? sql`SELECT company_id, body FROM notes ORDER BY body`
			: sql`SELECT company_id, body FROM notes WHERE company_id = ${alsoFilterFor} ORDER BY body`;

	if (company === null) {
		const [rows] = await sql.transaction([select]);
		return rows as Note[];
	}
	const [, rows] = await sql.transaction([
		sql`SELECT set_config('app.company_id', ${company}, true)`,
		select,
	]);
	return rows as Note[];
}
