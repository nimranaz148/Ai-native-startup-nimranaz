// The tiny worker as a Promptfoo custom provider: the same loop and tool that `npm start` uses.
import Anthropic from "@anthropic-ai/sdk";
import { readFileSync } from "node:fs";
import { runWorker } from "./src/loop.ts";

export default class TinyWorkerProvider {
	private model: string;
	private label: string;

	constructor(options: { label?: string; config?: { model?: string } }) {
		this.model = options.config?.model ?? "claude-opus-5-5";
		this.label = options.label ?? this.model;
	}

	id() {
		return this.label;
	}

	async callApi(task: string) {
		// REPLAY=<results file> grades saved answers again without paying the worker twice.
		if (process.env.REPLAY) {
			const saved = JSON.parse(readFileSync(process.env.REPLAY, "utf8")).results.results.find(
				(r: any) => task.includes(`'${r.vars.line}'`) && r.response?.metadata?.model === this.model,
			);
			if (!saved) throw new Error("No saved answer for this case");
			return saved.response;
		}
		const client = new Anthropic();
		const result = await runWorker(task, (params) => client.messages.create(params), this.model);
		const prompt = result.calls.reduce((sum, c) => sum + c.inputTokens, 0);
		const completion = result.calls.reduce((sum, c) => sum + c.outputTokens, 0);
		return {
			output: result.answer || `(no answer: ${result.stoppedBecause})`,
			cost: result.totalCostUsd,
			tokenUsage: { prompt, completion, total: prompt + completion },
			metadata: { model: this.model, calls: result.calls.length, stoppedBecause: result.stoppedBecause },
		};
	}
}
