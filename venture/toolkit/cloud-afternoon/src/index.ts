import { DurableObject, env } from "cloudflare:workers";
import { readNotes } from "./notes.ts";

// One Durable Object per company. The object's NAME decides whose counter it is:
// idFromName("company:a") always reaches the same object, and "company:b" reaches a different one,
// each with its own private storage.
export class Counter extends DurableObject {
	// Synchronous key-value access on SQLite-backed storage, so two requests cannot interleave
	// between the read and the write.
	increment(): number {
		const next = (this.ctx.storage.kv.get<number>("count") ?? 0) + 1;
		this.ctx.storage.kv.put("count", next);
		return next;
	}
}

// Company names in this toolkit come from the URL. From step 20 on, the company always
// comes from the signed-in user, never from input.
const COMPANY = /^[a-z0-9][a-z0-9_-]{0,63}$/;

export default {
	async fetch(request, _env, ctx): Promise<Response> {
		const url = new URL(request.url);

		if (url.pathname === "/hello") {
			return new Response(`Hello ${env.WORLD}!`);
		}

		if (url.pathname === "/rows") {
			// A test header, only in this toolkit. Anyone can send any value, so this is NOT
			// sign-in. From step 20 on, the company always comes from the signed-in user.
			const company = request.headers.get("x-test-company") ?? "";
			if (!COMPANY.test(company)) {
				return Response.json({ error: "x-test-company header required" }, { status: 400 });
			}
			const rows = await readNotes(env.DATABASE_URL, company);
			return Response.json({ company, rows });
		}

		const match = /^\/count\/([^/]+)$/.exec(url.pathname);
		if (match) {
			const company = decodeURIComponent(match[1]!);
			if (!COMPANY.test(company)) {
				return Response.json({ error: "invalid company name" }, { status: 400 });
			}
			const stub = ctx.exports.Counter.get(ctx.exports.Counter.idFromName(`company:${company}`));
			return Response.json({ company, count: await stub.increment() });
		}

		return Response.json({ error: "not found" }, { status: 404 });
	},
} satisfies ExportedHandler<Env>;
