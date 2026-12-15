// Gives the Worker's role (toolkit_worker) a login with a fresh random password, and writes its
// connection string to .dev.vars. Nothing secret is printed.
// Needs .env.owner (git-ignored) holding one line: OWNER_DATABASE_URL=<owner connection string>
import { neon } from "@neondatabase/serverless";
import { randomBytes } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";

const line = readFileSync(".env.owner", "utf8")
	.split(/\r?\n/)
	.find((l) => l.startsWith("OWNER_DATABASE_URL="));
if (!line) throw new Error(".env.owner has no OWNER_DATABASE_URL= line");
const ownerUrl = line.slice("OWNER_DATABASE_URL=".length).trim().replace(/^["']|["']$/g, "");

// Hex only, so it is safe inside the SQL string and the URL. ALTER ROLE takes no parameters.
const password = `Tk1-${randomBytes(24).toString("hex")}`;

try {
	const sql = neon(ownerUrl);
	await sql.query(`ALTER ROLE toolkit_worker LOGIN PASSWORD '${password}'`);
	const url = new URL(ownerUrl);
	url.username = "toolkit_worker";
	url.password = password;
	writeFileSync(".dev.vars", `DATABASE_URL=${url.toString()}\n`);
	console.log("OK: toolkit_worker can log in; .dev.vars written.");
} catch (error) {
	// Print the message only, never the connection string or the password.
	const message = String(error?.message ?? error)
		.replaceAll(password, "***")
		.replace(/postgres(ql)?:\/\/\S+/g, "***");
	console.error(`Failed: ${message}`);
	process.exitCode = 1;
}
