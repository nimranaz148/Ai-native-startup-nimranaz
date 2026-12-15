// US dollars per million tokens. Read on 2026-12-15 from the Claude API reference cached 2026-11-03;
// check the pricing page before relying on them.
export const PRICES: Record<string, { input: number; output: number }> = {
  "claude-opus-5-5": { input: 4, output: 20 },
  "claude-haiku-5-5": { input: 0.1, output: 0.5 },
};

export function costUsd(model: string, inputTokens: number, outputTokens: number): number {
  // A model with no price here is charged at the highest one, so the cap errs on the safe side.
  const price = PRICES[model] ?? PRICES["claude-opus-5-5"];
  return (inputTokens * price.input + outputTokens * price.output) / 1_000_000;
}
