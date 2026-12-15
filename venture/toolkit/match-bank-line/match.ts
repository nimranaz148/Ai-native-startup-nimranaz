export type BankLine = { date: string; amountCents: number; currency: string; reference?: string };
export type Entry = BankLine & { id: string };
export type Match =
  | { status: "matched"; entryId: string }
  | { status: "ambiguous"; entryIds: string[] }
  | { status: "split"; entryIds: string[] }
  | { status: "unmatched"; reason: "no_match" | "foreign_currency" };

const DAY_MS = 86_400_000;
const MAX_DAYS_APART = 3;

// Rule 7: bad input is an error, never a quiet "no match".
function dayNumber(item: BankLine): number {
  if (!Number.isSafeInteger(item.amountCents)) throw new Error(`Amount is not whole cents: ${item.amountCents}`);
  const time = Date.parse(`${item.date}T00:00:00Z`);
  // The round trip rejects dates that don't exist, such as 30 February.
  if (Number.isNaN(time) || new Date(time).toISOString().slice(0, 10) !== item.date) {
    throw new Error(`Not a real date: ${item.date}`);
  }
  return time / DAY_MS;
}

export function matchBankLine(line: BankLine, entries: Entry[], homeCurrency: string): Match {
  const day = dayNumber(line);
  if (line.currency !== homeCurrency) return { status: "unmatched", reason: "foreign_currency" };

  const candidates = entries.filter(
    (e) => Math.abs(dayNumber(e) - day) <= MAX_DAYS_APART && e.currency === line.currency,
  );
  const exact = candidates.filter((e) => e.amountCents === line.amountCents);

  const byReference = line.reference ? exact.filter((e) => e.reference === line.reference) : [];
  if (byReference.length === 1) return { status: "matched", entryId: byReference[0].id };
  if (exact.length === 1) return { status: "matched", entryId: exact[0].id };
  if (exact.length > 1) return { status: "ambiguous", entryIds: exact.map((e) => e.id) };

  // Rule 5: pairs only, same direction as the line. Fine for a month of entries; slow for huge lists.
  const sameSign = candidates.filter((e) => Math.sign(e.amountCents) === Math.sign(line.amountCents));
  const pairs: string[][] = [];
  for (let i = 0; i < sameSign.length; i++) {
    for (let j = i + 1; j < sameSign.length; j++) {
      if (sameSign[i].amountCents + sameSign[j].amountCents === line.amountCents) {
        pairs.push([sameSign[i].id, sameSign[j].id]);
      }
    }
  }
  if (pairs.length === 1) return { status: "split", entryIds: pairs[0] };
  if (pairs.length > 1) return { status: "ambiguous", entryIds: [...new Set(pairs.flat())] };
  return { status: "unmatched", reason: "no_match" };
}
