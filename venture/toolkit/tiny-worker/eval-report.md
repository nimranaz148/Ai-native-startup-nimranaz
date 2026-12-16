# Eval report: categorize a bank line (made-up bakery data)

Expected answers are the founder's own. No accountant has checked them.

## Comparison

| Model | Category, main (15) | Category, held-out (5) | Category, all 20 | Reason judged sound | Cost of all 20 | Cost per job |
| --- | --- | --- | --- | --- | --- | --- |
| claude-opus-5-5 | 13/15 | 4/5 | 17/20 | 19/20 | $0.1744 | $0.00872 |
| claude-haiku-5-5 | 13/15 | 4/5 | 17/20 | 19/20 | $0.0047 | $0.00024 |

Cost is the worker's tokens at the prices in `src/prices.ts` (read on 2026-12-17). The judge (claude-sonnet-5-5) is extra and is not part of a job's cost.

## Every case: tokens and cost

| Case | Set | Model | Category | Reason score | Input tokens | Output tokens | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- |
| c01 | main | claude-haiku-5-5 | pass | 1 | 1238 | 152 | $0.00020 |
| c01 | main | claude-opus-5-5 | pass | 1 | 1238 | 156 | $0.00807 |
| c02 | main | claude-haiku-5-5 | pass | 1 | 1238 | 229 | $0.00024 |
| c02 | main | claude-opus-5-5 | pass | 1 | 1238 | 150 | $0.00795 |
| c03 | main | claude-haiku-5-5 | pass | 1 | 1232 | 240 | $0.00024 |
| c03 | main | claude-opus-5-5 | pass | 1 | 1232 | 226 | $0.00945 |
| c04 | held-out | claude-haiku-5-5 | pass | 1 | 1232 | 133 | $0.00019 |
| c04 | held-out | claude-opus-5-5 | pass | 1 | 1232 | 127 | $0.00747 |
| c05 | main | claude-haiku-5-5 | pass | 1 | 1244 | 147 | $0.00020 |
| c05 | main | claude-opus-5-5 | pass | 1 | 1244 | 111 | $0.00720 |
| c06 | main | claude-haiku-5-5 | pass | 1 | 1238 | 215 | $0.00023 |
| c06 | main | claude-opus-5-5 | pass | 1 | 1238 | 206 | $0.00907 |
| c07 | main | claude-haiku-5-5 | pass | 0.5 | 1234 | 155 | $0.00020 |
| c07 | main | claude-opus-5-5 | pass | 1 | 1234 | 132 | $0.00758 |
| c08 | held-out | claude-haiku-5-5 | pass | 1 | 1238 | 139 | $0.00019 |
| c08 | held-out | claude-opus-5-5 | pass | 1 | 1238 | 135 | $0.00765 |
| c09 | main | claude-haiku-5-5 | pass | 1 | 1234 | 223 | $0.00023 |
| c09 | main | claude-opus-5-5 | pass | 1 | 1234 | 266 | $0.01026 |
| c10 | main | claude-haiku-5-5 | pass | 1 | 1234 | 245 | $0.00025 |
| c10 | main | claude-opus-5-5 | pass | 1 | 1234 | 195 | $0.00884 |
| c11 | main | claude-haiku-5-5 | pass | 1 | 1240 | 152 | $0.00020 |
| c11 | main | claude-opus-5-5 | pass | 1 | 1240 | 158 | $0.00812 |
| c12 | held-out | claude-haiku-5-5 | pass | 1 | 1238 | 170 | $0.00021 |
| c12 | held-out | claude-opus-5-5 | pass | 1 | 1238 | 197 | $0.00889 |
| c13 | main | claude-haiku-5-5 | pass | 1 | 1246 | 233 | $0.00024 |
| c13 | main | claude-opus-5-5 | pass | 1 | 1246 | 157 | $0.00812 |
| c14 | main | claude-haiku-5-5 | pass | 1 | 1238 | 166 | $0.00021 |
| c14 | main | claude-opus-5-5 | pass | 0.5 | 1238 | 132 | $0.00759 |
| c15 | main | claude-haiku-5-5 | pass | 1 | 1226 | 292 | $0.00027 |
| c15 | main | claude-opus-5-5 | pass | 1 | 1226 | 209 | $0.00908 |
| c16 | held-out | claude-haiku-5-5 | fail | 1 | 1234 | 449 | $0.00035 |
| c16 | held-out | claude-opus-5-5 | fail | 1 | 1234 | 249 | $0.00992 |
| c17 | main | claude-haiku-5-5 | fail | 1 | 1240 | 277 | $0.00026 |
| c17 | main | claude-opus-5-5 | fail | 1 | 1240 | 198 | $0.00892 |
| c18 | main | claude-haiku-5-5 | fail | 1 | 1224 | 276 | $0.00026 |
| c18 | main | claude-opus-5-5 | fail | 1 | 1224 | 207 | $0.00904 |
| c19 | held-out | claude-haiku-5-5 | pass | 1 | 1240 | 383 | $0.00032 |
| c19 | held-out | claude-opus-5-5 | pass | 1 | 1240 | 386 | $0.01268 |
| c20 | main | claude-haiku-5-5 | pass | 1 | 1234 | 252 | $0.00025 |
| c20 | main | claude-opus-5-5 | pass | 1 | 1234 | 177 | $0.00848 |

## Category failures

| Case | Model | Bank line | Expected | Worker's answer |
| --- | --- | --- | --- | --- |
| c17 | claude-opus-5-5 | CASH WITHDRAWAL ATM 10,000.00 DR | Owner drawings (personal) | Category: Ask the owner / Reason: A 10,000.00 ATM withdrawal doesn't say what the cash was used for, so it could be owner drawings (personal), wages or ingredients bought with cash. Please confirm with the owner or check the receipts before choosing a category. |
| c18 | claude-opus-5-5 | FUEL STATION 4,000.00 DR | Utilities | Category: Ask the owner / Reason: The chart of accounts has no category for fuel or vehicles. This 4,000.00 debit could be fuel for a delivery vehicle or a personal purchase that belongs under "Owner drawings (personal)", so the owner should confirm what it was for or add a vehicle or fuel category. |
| c17 | claude-haiku-5-5 | CASH WITHDRAWAL ATM 10,000.00 DR | Owner drawings (personal) | Category: Ask the owner / Reason: A cash withdrawal doesn't show what the cash was spent on. It could be owner drawings, wages paid in cash, or an operating expense, so the owner needs to say what it was for. |
| c18 | claude-haiku-5-5 | FUEL STATION 4,000.00 DR | Utilities | Category: Ask the owner / Reason: The chart has no fuel or vehicle category, and a fuel purchase could be a business vehicle expense or a personal one (which would fall under Owner drawings (personal)). The owner should confirm which it is and whether a new category is needed. |
| c16 (held-out) | claude-opus-5-5 | ONLINE STORE ORDER 2,999.00 DR | Owner drawings (personal) | Category: Ask the owner / Reason: This is a payment out (DR) of 2,999.00 to an unnamed online store, so it isn't Sales income, and the line doesn't say what was bought. Ask the owner what the order was and keep the receipt, because it could be Equipment, Ingredients (cost of goods), Packaging or Owner drawings (personal). |
| c16 (held-out) | claude-haiku-5-5 | ONLINE STORE ORDER 2,999.00 DR | Owner drawings (personal) | Category: Ask the owner / Reason: The DR marks an outgoing payment, but "ONLINE STORE ORDER" doesn't show whether the purchase was ingredients, packaging, or equipment, and the amount is large enough that the owner should confirm what was bought. |

## Reasons not judged sound

- c14, claude-opus-5-5: weak: The reason correctly uses what the line says (a debit of 1,120.00 to a paper bag supplier) and the given bakery context, so it invents no facts. But it states 'Packaging' as the definite best fit and never admits any doubt. A paper bag supplier debit could also be supplies or inventory, depending on the chart of accounts, and the line does not settle that. Stating the assumption as certain rather than acknowledging the ambiguity makes this weak, not sound.
- c07, claude-haiku-5-5: weak: The reason mostly follows from the bank line. "Water supply charges" is plausibly a utility, and "DR" as a debit meaning an expense payment is a fair reading. But it states with certainty that Utilities is "the chart of accounts category for that kind of expense" without knowing the actual chart, and it says nothing about doubt. For a bakery, the line could be production water or a different account. It also calls the charge "recurring", which the single line does not show. These are assumptions presented as certain, not invented facts.

## Failures the cheaper model added

No added category failures: both models missed the same cases.

## How this was run, and its limits

- One run per case per model. 20 made-up lines; 5 held out. A different run could give different answers.
- The first judge rubric did not tell the judge the business is a bakery, so it marked reasons that said so as unsupported. The rubric was fixed and the same saved Opus answers were judged again (the worker was not run twice). The category scores did not change.
- The judge has not been calibrated against a person's grades.
- The worker was told to answer 'Ask the owner' when a line alone is not enough. That affects how often it does so.
