// The judge for the "reason" only. A different model from both workers, so none grades itself.
import Anthropic from "@anthropic-ai/sdk";
import { costUsd } from "./src/prices.ts";

export default class JudgeProvider {
	id() {
		return "judge:claude-sonnet-5-5";
	}

	async callApi(prompt: string) {
		const response = await new Anthropic().messages.create({
			model: "claude-sonnet-5-5",
			max_tokens: 1000,
			messages: [{ role: "user", content: prompt }],
		});
		const text = response.content.map((b) => (b.type === "text" ? b.text : "")).join("");
		const { input_tokens, output_tokens } = response.usage;
		return {
			// Only the JSON object, in case the model wraps it in other words.
			output: /\{[\s\S]*\}/.exec(text)?.[0] ?? text,
			cost: costUsd("claude-sonnet-5-5", input_tokens, output_tokens),
			tokenUsage: { prompt: input_tokens, completion: output_tokens, total: input_tokens + output_tokens },
		};
	}
}
