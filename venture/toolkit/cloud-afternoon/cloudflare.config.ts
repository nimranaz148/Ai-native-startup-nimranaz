import { bindings, defineConfig, exports } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
	worker: {
		name: "ledger-desk-toolkit",
		// Today's date in UTC when this was written (2026-12-15).
		compatibilityDate: "2026-12-15",
		entrypoint,
		env: {
			WORLD: bindings.text("World"),
			// Value comes from .dev.vars locally and a Worker secret when deployed.
			DATABASE_URL: bindings.secret(),
		},
		exports: {
			// One counter object per company. SQLite-backed storage, as the step asks.
			Counter: exports.durableObject({ storage: "sqlite" }),
		},
	},
});
