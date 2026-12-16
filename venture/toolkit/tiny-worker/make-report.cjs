// Turns Promptfoo's result files into eval-report.md. Usage: node make-report.cjs
const fs = require("node:fs");

const files = { main: ["results/opus-dev-regraded.json", "results/haiku-dev.json"], held: ["results/held.json"] };
const rows = Object.entries(files).flatMap(([set, list]) =>
	list.flatMap((file) =>
		JSON.parse(fs.readFileSync(file, "utf8")).results.results.map((r) => {
			const parts = r.gradingResult?.componentResults ?? [];
			return {
				set,
				id: r.vars.id,
				line: r.vars.line,
				expected: r.vars.expected,
				model: r.response.metadata.model,
				output: r.response.output,
				cost: r.response.cost,
				tokensIn: r.response.tokenUsage.prompt,
				tokensOut: r.response.tokenUsage.completion,
				category: parts.find((p) => p.assertion?.metric === "category")?.pass === true,
				reason: parts.find((p) => p.assertion?.metric === "reason")?.score,
				note: parts.find((p) => p.assertion?.metric === "reason")?.reason,
			};
		}),
	),
);

const models = ["claude-opus-5-5", "claude-haiku-5-5"];
const of = (model, set) => rows.filter((r) => r.model === model && (!set || r.set === set));
const score = (list) => `${list.filter((r) => r.category).length}/${list.length}`;
const sound = (list) => `${list.filter((r) => r.reason === 1).length}/${list.length}`;
const sum = (list) => list.reduce((total, r) => total + r.cost, 0);
const one = (text) => text.replace(/\s*\n\s*/g, " / ").replace(/\|/g, "\\|");

const out = [
	"# Eval report: categorize a bank line (made-up bakery data)",
	"",
	"Expected answers are the founder's own. No accountant has checked them.",
	"",
	"## Comparison",
	"",
	"| Model | Category, main (15) | Category, held-out (5) | Category, all 20 | Reason judged sound | Cost of all 20 | Cost per job |",
	"| --- | --- | --- | --- | --- | --- | --- |",
	...models.map((m) => {
		const all = of(m);
		return `| ${m} | ${score(of(m, "main"))} | ${score(of(m, "held"))} | ${score(all)} | ${sound(all)} | $${sum(all).toFixed(4)} | $${(sum(all) / all.length).toFixed(5)} |`;
	}),
	"",
	"Cost is the worker's tokens at the prices in `src/prices.ts` (read on 2026-12-17). The judge (claude-sonnet-5-5) is extra and is not part of a job's cost.",
	"",
	"## Every case: tokens and cost",
	"",
	"| Case | Set | Model | Category | Reason score | Input tokens | Output tokens | Cost |",
	"| --- | --- | --- | --- | --- | --- | --- | --- |",
	...[...rows]
		.sort((a, b) => a.id.localeCompare(b.id) || a.model.localeCompare(b.model))
		.map((r) => `| ${r.id} | ${r.set === "held" ? "held-out" : "main"} | ${r.model} | ${r.category ? "pass" : "fail"} | ${r.reason} | ${r.tokensIn} | ${r.tokensOut} | $${r.cost.toFixed(5)} |`),
	"",
	"## Category failures",
	"",
	"| Case | Model | Bank line | Expected | Worker's answer |",
	"| --- | --- | --- | --- | --- |",
	...rows.filter((r) => !r.category).map((r) => `| ${r.id}${r.set === "held" ? " (held-out)" : ""} | ${r.model} | ${r.line} | ${r.expected} | ${one(r.output)} |`),
	"",
	"## Reasons not judged sound",
	"",
	...rows.filter((r) => r.reason !== 1).map((r) => `- ${r.id}, ${r.model}: ${one(r.note ?? "no verdict")}`),
	"",
	"## Failures the cheaper model added",
	"",
];
const failed = (m) => new Set(of(m).filter((r) => !r.category).map((r) => r.id));
const added = [...failed(models[1])].filter((id) => !failed(models[0]).has(id));
out.push(added.length ? added.join(", ") : "No added category failures: both models missed the same cases.");
out.push(
	"",
	"## How this was run, and its limits",
	"",
	"- One run per case per model. 20 made-up lines; 5 held out. A different run could give different answers.",
	"- The first judge rubric did not tell the judge the business is a bakery, so it marked reasons that said so as unsupported. The rubric was fixed and the same saved Opus answers were judged again (the worker was not run twice). The category scores did not change.",
	"- The judge has not been calibrated against a person's grades.",
	"- The worker was told to answer 'Ask the owner' when a line alone is not enough. That affects how often it does so.",
	"",
);
fs.writeFileSync("eval-report.md", out.join("\n"));
console.log("wrote eval-report.md");
