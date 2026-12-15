// Drafted by AI from SPEC.md before match.ts existed. All data is made up.
import { describe, expect, it } from "vitest";
import { matchBankLine, type BankLine, type Entry } from "./match.ts";

const line = (over: Partial<BankLine> = {}): BankLine => ({
  date: "2026-03-10", amountCents: -425000, currency: "PKR", ...over,
});
const entry = (id: string, over: Partial<Entry> = {}): Entry => ({ id, ...line(), ...over });
const run = (bankLine: BankLine, entries: Entry[]) => matchBankLine(bankLine, entries, "PKR");

describe("matchBankLine", () => {
  it("1. matches the same amount and date", () => {
    expect(run(line(), [entry("a")])).toEqual({ status: "matched", entryId: "a" });
  });
  it("2. allows three days, not four", () => {
    expect(run(line(), [entry("a", { date: "2026-03-07" })]).status).toBe("matched");
    expect(run(line(), [entry("a", { date: "2026-03-13" })]).status).toBe("matched");
    expect(run(line(), [entry("a", { date: "2026-03-14" })]).status).toBe("unmatched");
  });
  it("3. reports two possible matches instead of guessing", () => {
    expect(run(line(), [entry("a"), entry("b")])).toEqual({ status: "ambiguous", entryIds: ["a", "b"] });
  });
  it("4. uses the reference to choose", () => {
    expect(run(line({ reference: "INV-7" }), [entry("a"), entry("b", { reference: "INV-7" })]))
      .toEqual({ status: "matched", entryId: "b" });
  });
  it("5. proposes a split over two entries", () => {
    const parts = [entry("a", { amountCents: -400000 }), entry("b", { amountCents: -25000 })];
    expect(run(line(), parts)).toEqual({ status: "split", entryIds: ["a", "b"] });
  });
  it("6. never matches a refund to a payment", () => {
    expect(run(line({ amountCents: 425000 }), [entry("a")]).status).toBe("unmatched");
  });
  it("7. leaves a foreign currency for a person", () => {
    expect(run(line({ currency: "USD" }), [entry("a", { currency: "USD" })]))
      .toEqual({ status: "unmatched", reason: "foreign_currency" });
  });
  it("8. handles an empty list", () => {
    expect(run(line(), [])).toEqual({ status: "unmatched", reason: "no_match" });
  });
  it("9. refuses a fraction of a cent and an impossible date", () => {
    expect(() => run(line({ amountCents: -10.5 }), [])).toThrow();
    expect(() => run(line({ date: "2026-02-30" }), [])).toThrow();
  });
});

// Added after the review, and written by the AI, not by me (the founder). They record gaps the review found.
describe("matchBankLine: gaps found in review", () => {
  it("10. gives ambiguous when two different pairs add up to the line", () => {
    const entries = [
      entry("a", { amountCents: -600 }), entry("b", { amountCents: -400 }),
      entry("c", { amountCents: -700 }), entry("d", { amountCents: -300 }),
    ];
    expect(run(line({ amountCents: -1000 }), entries).status).toBe("ambiguous");
  });
  it("11. matches a zero line to a zero entry", () => {
    expect(run(line({ amountCents: 0 }), [entry("a", { amountCents: 0 })]))
      .toEqual({ status: "matched", entryId: "a" });
  });
  it("12. throws on a null list of entries instead of returning a wrong answer", () => {
    expect(() => matchBankLine(line(), null as unknown as Entry[], "PKR")).toThrow();
  });
});

// Test 13: the idea and both answers (second reference "INV-7", status "ambiguous") are the founder's.
// The AI only typed it into the file.
describe("matchBankLine: founder's test", () => {
  it("13. gives ambiguous when two entries share the same reference", () => {
    const result = run(line({ reference: "INV-7" }), [
      entry("a", { reference: "INV-7" }),
      entry("b", { reference: "INV-7" }),
    ]);
    expect(result).toEqual({ status: "ambiguous", entryIds: ["a", "b"] });
  });
});
