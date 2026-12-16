// Loads the founder's golden set. SPLIT=held runs only the held-out cases; otherwise the others.
import { readFileSync } from "node:fs";

type Case = { id: string; kind: string; line: string; expected: string; held_out: boolean };

export default function loadCases() {
	const held = process.env.SPLIT === "held";
	const rows: Case[] = readFileSync(new URL("./golden/cases.jsonl", import.meta.url), "utf8")
		.trim()
		.split(/\r?\n/)
		.map((line) => JSON.parse(line));
	const empty = rows.filter((r) => !r.expected).map((r) => r.id);
	if (empty.length) throw new Error(`Cases without an expected answer: ${empty.join(", ")}`);
	return rows
		.filter((r) => r.held_out === held)
		.map((r) => ({
			description: `${r.id} (${r.kind}) ${r.line}`,
			vars: { id: r.id, line: r.line, expected: r.expected },
		}));
}
