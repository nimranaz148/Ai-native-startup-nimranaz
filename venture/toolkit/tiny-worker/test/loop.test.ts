import type Anthropic from "@anthropic-ai/sdk";
import { describe, expect, it } from "vitest";
// The model's real answers, saved from one run of `npm start` on 2026-12-15 (no key in them).
import saved from "../fixtures/recorded.json" with { type: "json" };
import { MAX_TURNS, runWorker, type CreateMessage } from "../src/loop.ts";

const [asksForTool, answers] = saved as unknown as Anthropic.Message[];

// Replays saved answers in order, repeating the last one. No key, no network.
const replay = (...messages: Anthropic.Message[]): CreateMessage => {
  let next = 0;
  return async () => messages[Math.min(next++, messages.length - 1)];
};

describe("tiny worker loop", () => {
  it("calls the tool once with the right input and stops on the answer", async () => {
    const result = await runWorker("Categorize a line", replay(asksForTool, answers));
    expect(result.calls.flatMap((c) => c.toolCalls)).toEqual([
      { name: "lookupCategories", input: { businessId: "bakery-demo" } },
    ]);
    expect(result.stoppedBecause).toBe("answer");
    expect(result.answer).toContain("Ingredients");
  });

  it("stops at the turn cap when the model keeps asking for the tool", async () => {
    const result = await runWorker("Loop forever", replay(asksForTool));
    expect(result.stoppedBecause).toBe("turn_cap");
    expect(result.calls).toHaveLength(MAX_TURNS);
    expect(MAX_TURNS).toBe(5);
  });

  it("stops at the cost cap before paying for another call", async () => {
    const expensive = { ...asksForTool, usage: { ...asksForTool.usage, output_tokens: 3000 } };
    const result = await runWorker("Expensive", replay(expensive));
    expect(result.stoppedBecause).toBe("cost_cap");
    expect(result.calls).toHaveLength(1);
  });
});
