# Review of match.ts

Review text supplied by me (the founder). The AI that wrote the code then checked each claim by running it; the results are in the last column.

## Checklist

**1. Does the code do only what the spec says?**
Mostly yes: rules 1 to 6 match the code. It also does a few things the spec does not state:
- It validates every entry's date and amount, including entries in other currencies, so one bad entry makes any match throw.
- `Number.isSafeInteger` rejects more than the spec says: `NaN`, `Infinity` and whole numbers too large to store exactly.
- A line of 0 is not covered by the spec.

**2. Did the AI change the tests to make them pass?**
No. Correction to a first reading: I did not write the tests by hand. The AI drafted the spec and the tests from the spec before any code existed, I accepted them, and they were not edited after `match.ts` was written. The tests failed first (8 of 9), then passed.

**3. Is any spec case untested?**
The spec lists 9 cases and the test file has 9 tests. But two rules have no case of their own in the spec:
- Rule 5, several pairs that add up: the code returns `ambiguous`.
- Rule 7, a date that does not exist: the test file covers it (inside test 9), the spec's case list does not mention it.

**4. Empty list, wrong type, huge list?**
- Empty list: returns `unmatched / no_match`, as case 8 expects.
- Wrong type inside an item: throws a clear error.
- Wrong type for the whole input (entries not a list, or a null line): throws a raw `TypeError`.
- Huge list: the nested loop is O(n squared) over entries in the date window, with no cap, and the list of pairs can grow large.

**5. A line I cannot explain?** None.

## Mistake the review caught
The code is not safe against bad input: a null line or null entries crash with a raw `TypeError`, and one bad entry in another currency stops every match. The spec said "throw an error", but not that one bad entry should block all matching.

## What I would do next
Add tests for: several pairs, a zero amount, two entries with the same reference, a bad entry in another currency, and null input. Then decide whether a bad entry should be skipped or should stop the run.

## Checked by running the code
| Claim | Result |
| --- | --- |
| A bad date in a USD entry makes the whole match throw | Confirmed: `Not a real date: 2026-02-30` |
| Null entries or a null line throw a raw TypeError | Confirmed |
| `NaN` amount is rejected | Confirmed |
| Two different pairs give `ambiguous` | Confirmed, but it returns all four ids joined, not the pairs |
| A zero line | Matches a zero entry, and two zero entries give `ambiguous` |
