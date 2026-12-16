// US dollars per million tokens. Read on 2026-12-17 from
// https://platform.claude.com/docs/en/about-claude/pricing (Haiku: prompts up to 100,000 tokens).
export const PRICES: Record<string, { input: number; output: number }> = {
  "claude-opus-5-5": { input: 4, output: 20 },
  "claude-sonnet-5-5": { input: 2, output: 10 },
  "claude-haiku-5-5": { input: 0.1, output: 0.5 },
};

export function costUsd(model: string, inputTokens: number, outputTokens: number): number {
  // A model with no price here is charged at the highest one, so the cap errs on the safe side.
  const price = PRICES[model] ?? PRICES["claude-opus-5-5"];
  return (inputTokens * price.input + outputTokens * price.output) / 1_000_000;
}
