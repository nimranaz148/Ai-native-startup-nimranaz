import type Anthropic from "@anthropic-ai/sdk";
import { costUsd } from "./prices.ts";
import { categoriesTool, lookupCategories } from "./tool.ts";

export const MAX_TURNS = 5;
export const MAX_COST_USD = 0.05;

export type CreateParams = Anthropic.MessageCreateParamsNonStreaming;
// The loop takes "how to call the model" as a parameter, so tests can replay answers with no key.
export type CreateMessage = (params: CreateParams) => Promise<Anthropic.Message>;

export type CallTrace = {
  turn: number;
  model: string;
  inputTokens: number;
  outputTokens: number;
  costUsd: number;
  ms: number;
  stopReason: string | null;
  toolCalls: { name: string; input: unknown }[];
};

export type Result = {
  stoppedBecause: "answer" | "turn_cap" | "cost_cap" | "other";
  answer: string;
  totalCostUsd: number;
  calls: CallTrace[];
  responses: Anthropic.Message[];
};

export async function runWorker(task: string, createMessage: CreateMessage, model = "claude-haiku-5-5"): Promise<Result> {
  const messages: Anthropic.MessageParam[] = [{ role: "user", content: task }];
  const calls: CallTrace[] = [];
  const responses: Anthropic.Message[] = [];
  let totalCostUsd = 0;

  const finish = (stoppedBecause: Result["stoppedBecause"], answer = ""): Result => ({
    stoppedBecause, answer, totalCostUsd, calls, responses,
  });

  // The turn cap is the loop itself: a confused model cannot keep us going.
  for (let turn = 1; turn <= MAX_TURNS; turn++) {
    const started = Date.now();
    const response = await createMessage({
      model,
      max_tokens: 1000, // also limits how far one call can overshoot the cost cap
      system: "You are a bookkeeping assistant for the business bakery-demo. A person approves every suggestion.",
      tools: [categoriesTool],
      messages: [...messages],
    });
    responses.push(response);

    const toolUses = response.content.filter((b) => b.type === "tool_use");
    const cost = costUsd(response.model, response.usage.input_tokens, response.usage.output_tokens);
    totalCostUsd += cost;
    calls.push({
      turn,
      model: response.model,
      inputTokens: response.usage.input_tokens,
      outputTokens: response.usage.output_tokens,
      costUsd: cost,
      ms: Date.now() - started,
      stopReason: response.stop_reason,
      toolCalls: toolUses.map((t) => ({ name: t.name, input: t.input })),
    });

    const text = response.content.map((b) => (b.type === "text" ? b.text : "")).join("");
    if (response.stop_reason === "end_turn") return finish("answer", text);
    // A refusal or a cut-off answer is not a tool request, so never run tools on it.
    if (response.stop_reason !== "tool_use") return finish("other", text);
    // Money is checked after each call and before we pay for another one.
    if (totalCostUsd >= MAX_COST_USD) return finish("cost_cap");

    const results: Anthropic.ToolResultBlockParam[] = toolUses.map((use) => {
      try {
        if (use.name !== categoriesTool.name) throw new Error(`Unknown tool ${use.name}`);
        return { type: "tool_result", tool_use_id: use.id, content: lookupCategories(use.input) };
      } catch (error) {
        return { type: "tool_result", tool_use_id: use.id, content: String(error), is_error: true };
      }
    });

    // The model's whole turn goes back unchanged, then all tool results in one message.
    messages.push({ role: "assistant", content: response.content }, { role: "user", content: results });
  }
  return finish("turn_cap");
}
