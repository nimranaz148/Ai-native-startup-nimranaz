# matchBankLine

_Drafted by AI and accepted as a default; not yet checked by an accountant._

## Takes
- One bank line: `date` (YYYY-MM-DD), `amountCents` (whole number; money out is negative), `currency`, optional `reference`.
- A list of open book entries with the same fields plus `id`.
- The business's own currency.

## Returns
- `{ status: "matched", entryId }`
- `{ status: "ambiguous", entryIds }`: a person must choose.
- `{ status: "split", entryIds }`: exactly one set of two entries adds up to the line; a person must confirm.
- `{ status: "unmatched", reason }`

## Rules
1. A candidate has the same currency and a date within 3 days either side.
2. An exact match also has the same amount, including its sign.
3. If the line has a reference and exactly one exact match carries it, that one matches.
4. Otherwise one exact match is `matched`, several are `ambiguous`. Never guess.
5. With no exact match, look for two candidates of the line's sign that add up to it. One such pair is `split`; several are `ambiguous`.
6. A line in a currency other than the business's own is `unmatched` with reason `foreign_currency`.
7. Amounts that are not whole numbers, or dates that don't exist, throw an error.

## Cases
1. Same amount and date: matched.
2. Three days apart: matched. Four days apart: unmatched.
3. Two possible matches, no reference: ambiguous.
4. Two possible matches, one has the reference: matched.
5. A payment split over two entries: split.
6. A refund (money in) must not match a payment out of the same size.
7. A line in a foreign currency: unmatched, `foreign_currency`.
8. No entries at all: unmatched, `no_match`.
9. An amount with a fraction of a cent: error.
