# Step 6: Measure an AI Worker

Defence 1 video: https://youtu.be/dLUaL2zsba4

**Done when:** twenty cases have answers I set, and two models are compared on score and cost.

## Golden set
- `venture/toolkit/tiny-worker/golden/cases.jsonl`: 20 made-up bank lines, 5 held out. The AI wrote the lines; I filled every `expected` answer.
- I changed one answer before any run (c06, gas, was a typing mistake).
- No accountant has checked my answers.

## Eval
- Promptfoo 0.128.0: `provider.ts` (the worker), `judge.ts`, `cases.ts`, `check-category.cjs`, `promptfooconfig.yaml`, `make-report.cjs`. Results in `eval-report.md`.
- Category is checked by code. Only the reason is graded, by claude-sonnet-5-5, a model that is not one of the two compared.
- Opus 5.5 and Haiku 5.5: both 17/20 on category and 19/20 reasons sound. Cost of all 20: $0.1744 against $0.0047.
- **What failed and what changed:** the first judge rubric did not say the business is a bakery, so the judge marked four Opus reasons as weak, some of them only for saying "bakery". The AI found this, asked me, fixed the rubric and judged the same saved answers again.
- All runs together cost about $0.40 of API credit (worker and judge tokens at list price; an estimate, not a bill).

## Model choice
I chose Haiku 5.5 (the AI recommended it and I accepted). The worker's default model is now `claude-haiku-5-5`. See the decision log.

## Talk-through: my quality bar
My words:
> Before I'd take money for it, out of 100 bank lines it can get at most 1 confidently wrong, and it can ask the owner about at most 15.
> A shopkeeper won't mind answering a few questions, but if it puts something in the wrong category without telling them, their books are wrong and they might not find out until tax time. So when it's unsure it should ask, especially for loans, cash withdrawals, big amounts and anything that could be personal. But if it asks about much more than 15, they might as well do it themselves.
> Why Haiku: it was the recommended option, it's very cheap (about $0.24 per 1,000 lines) and it looked good enough to start with. I haven't properly compared it against other models myself yet.

Against the test (the AI's reading): 0 of 20 confidently wrong, but 20 lines cannot show a rate of 1 in 100. It asked the owner on 4 of 20 (c16, c17, c18, c20), which is 20% and above my 15. The set is loaded with awkward lines, so real lines may differ. **The bar is not shown to be met.**

## Second AI review (Codex, read-only, on a copy without `.env` or result files)
Its grades: correctness 5, safety and privacy 8, clarity 7. How each point was weighed:

| Codex said | What I did |
| --- | --- |
| Expected answers are not accountant-checked; c16, c17 and c18 are not supported by the line alone | **True, left open.** They are my answers. I did not change them after seeing results. An accountant should check them. |
| The report lacks per-case tokens and cost | **Fixed:** added to `eval-report.md`. |
| Result files are missing, so scores cannot be checked | **Partly open:** `results/` is git-ignored. `eval-report.md` now lists every case. |
| `src/run.ts` is missing | **Not an issue:** it exists in the project; it was left out of the copy. |
| The decision log mentions my budget and that I have little money | My own words about myself. Left as it is. |
| Video, practice questions and reflection are open | True at the time of review. |

## End-of-step review (graded by the AI, one round, after the Codex review)
| Area | Grade | Evidence and gap |
| --- | --- | --- |
| Correctness | 8 | 3 tests and typecheck pass; report built from result files. Gaps: expected answers have no accountant check, one run per case, the judge is not calibrated against a person, and my quality bar is not shown to be met. |
| Safety and privacy | 9.5 | Made-up data; no API key matched a scan; `.env` and `results/` are git-ignored. |
| Clarity | 9 | `eval-report.md` has the comparison, every case and the limits. |

The 9.5 target is not reached for correctness or clarity. These need an accountant and more cases, not more editing.

What I would do differently (the AI's suggestion, not yet mine): have the expected answers checked before the first run, and tell the judge the business context from the start.

## Still open
An accountant's check of the expected answers.

## Practice questions
Score: 9 of 9 counted (questions 1 and 3 to 10), no missed domains. Answered one at a time in chat before the answers were shown.
**Question 2 is not counted:** the AI showed me options it had made up instead of the ones in the README. It found this when checking the key. So this is not a full score out of ten.

## Reflection
1. **Kya seekha:** Model ko ek maloom golden set par maapna parta hai, aur sahi jawab pehle fix karne hote hain. Sasta model bhi mehnge ke barabar nikal sakta hai, lekin ye apne data par check karke hi pata chalta hai.
2. **Kya mushkil tha aur kaise hal hua:** 20 bank lines ke sahi jawab khud tay karna mushkil tha, khaas kar jahan line se pata nahi chalta. Maine apni samajh se bhare, aur ek typo theek kiya.
3. **Aage khud kya seekhungi/seekhunga:** Kisi accountant se ye jawab check karwana, aur asli jaisi zyada lines par dobara maapna.

(Drafted by the AI from this session; I read and approved it.)
