# Decision log

| Date | Decision | Options considered | Who decided | Why | Evidence | What would change it |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-15 | Build the default venture, Ledger Desk | Ledger Desk; my own idea | An academy default I kept | Learn the whole company on the guided example first | None yet: no customer conversations | An idea of my own tested with real people |
| 2026-12-15 | Monthly budget for the company: $1 | A larger budget; the zero-cost route | Me | I have very little money, and the toolkit costs cents | First real model run cost $0.0138 | A paid Cloudflare plan or real customers |
| 2026-12-16 | Stay on the free plans of Cloudflare and Neon; no paid upgrade | Cloudflare Workers Paid ($5 a month minimum); Neon Launch (pay per use) | Me | I set a $1 limit and will use the free limits | Step 5 runs on both free plans; the numbers for 10 and 1,000 customers are an untested estimate | Paying customers, or traffic near a free limit |
| 2026-12-17 | Use Claude Haiku 5.5 for categorizing bank lines | Haiku 5.5; Opus 5.5 | The co-founder's suggestion I accepted | It was the recommended option, it is very cheap (about $0.24 per 1,000 lines) and it looked good enough to start with. I have not properly compared it against other models myself yet | Step 6 eval: both 17/20 on category; all 20 cost $0.0047 on Haiku and $0.1744 on Opus. 20 made-up lines, one run, no accountant check | Haiku missing real lines Opus gets right, or a confident wrong answer on a costly line |
| 2026-12-17 | Quality bar before I charge: out of 100 bank lines at most 1 confidently wrong, and at most 15 asked back to the owner | A bar set by what the test scored; a bar set by what a shopkeeper needs | Me | A few questions are fine, but a silent wrong category makes the books wrong, maybe unnoticed until tax time. If it asks much more than 15, they might as well do it themselves | None yet from a shopkeeper; this is my judgement | What real shopkeepers say they will tolerate |

## Starting guesses (not evidence)

Step 1's interview was done in short form. Nothing below has been tested with a shopkeeper yet: I have not talked to or watched any of them. These are guesses for steps 9 to 12.

| # | Guess | Whose words |
| --- | --- | --- |
| 1 | The first customers are book shops in Urdu Bazar, which still keep their books on paper registers. | Mine |
| 2 | They put their books off until the last moment. Monthly figures arrive late, and shop spending gets mixed with household spending. | Mine |
| 3 | Many shops have a young son who helps in the shop, so the buyer (the father) and the daily user (the son) may be different people. | Mine |
| 4 | Once they see a working prototype that handles their books on WhatsApp, they will pay. They do not want to spend money on something they have not seen work. | Mine |
| 5 | The fathers will trust an AI worker with the books once they see it working. | Mine |
| 6 | I want to earn from this business. | Mine |
| 7 | I have no accountant to sign off the output. | Mine |

Evidence so far: none. I wrote "I saw this myself" in the chat, then said I have not yet watched a shopkeeper work, so I treat this as a guess.

Biggest unknowns, to test in steps 11 and 12:
1. Will they pay, and how much? ("They will pay after a demo" is my hope, not data.)
2. Will they trust an AI worker with their books, and who signs off?
3. How many shops really work this way, and how much does the problem cost them in time or money? (I do not know yet.)

A note to myself: showing "magic" in a demo is not evidence. A shopkeeper who says yes to a demo is not the same as one who pays. Step 12 and step 13 have to test the payment.

Still open: why I am the right person for this (not answered yet).
