# Step 3: Code you can direct

**Done when:** `match.ts` passes tests that were written first, and I can explain every line.

## Status
- `SPEC.md` and `match.test.ts` were drafted by AI and accepted as a default. I did not write them by hand.
- Tests were run before the code existed: 8 of 9 failed (number 9 passed only because the empty stub also threw).
- After writing `match.ts`: 9 of 9 pass. The tests were not changed.
- After my review, the AI added three more tests (numbers 10 to 12: two different pairs, a zero line, null entries). I did not write them. All 12 pass. They record current behaviour; I still have to decide whether a bad entry should be skipped or should stop the run.
- Test 13 (two entries with the same reference give `ambiguous`) is mine: I chose the case, the second reference (`INV-7`) and the status (`ambiguous`); the AI typed it into the file. It passed on the first run, so it confirms what the code already does and did not find a bug.
- Run from `venture/toolkit/tiny-worker/`: `npx vitest run --root ..`

## AI's own review (input for my review, not a replacement)
Gaps with no test yet:
1. Two different pairs that add up to the line (the code says `ambiguous`).
2. Two entries carrying the same reference.
3. A split of three or more entries is reported as `unmatched`.
4. An entry with a bad date throws for the whole run, even if it is far from the line's date.

## My review
`venture/toolkit/match-bank-line/REVIEW.md` was written from my answers to the five checklist questions, and the AI checked each claim by running the code. Mistake caught: the code throws a raw `TypeError` on null input, and one bad entry in another currency stops every match.

## Open
- A qualified accountant has not checked the rules.

## Practice questions
Score: 9 out of 10. I answered each one myself in chat; the AI sent them one at a time and scored them against the key afterwards.
Missed: question 8 (I chose code first, then spec and tests; the right order is spec, failing tests, the agent's code, then my review). Domain 1, The AI-Native Founder's Toolkit (1.2 Directing Code You Did Not Write). Re-read: Key concepts.

## Reflection
**Learned:** the spec and the failing tests must come first, then the agent's code, then my review, because tests written after the code only describe what was built. All tests passing is not enough: I still have to look for cases the spec missed and for things the code does that nobody asked for.
**Hard:** I missed the order of the build steps in one practice question. In my review, the code looked fine until I checked what happens with bad input, and found that one bad entry or a null value can crash the whole match.
**Next on my own:** learn to write tests for bad input (null, zero, huge lists) and decide whether a bad entry should be skipped or should stop the run.
