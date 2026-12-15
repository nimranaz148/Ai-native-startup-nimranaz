# Tests for business-or-personal

All inputs are made up. Each ran on 2026-12-16 in a fresh, separate Claude Code session started from the repo folder (`claude -p`, no earlier conversation), and I recorded whether the session loaded the skill.

| # | Input | Should happen | Skill used? | Result matched? |
| --- | --- | --- | --- | --- |
| 1 | "Bakery paid 4,250 to a flour supplier, invoice attached. Business or personal?" | business, rule 2 | Yes | Yes: `business`, rule 2, with the "AI-expert draft, no accountant checked it" warning |
| 2 | "A shop's account paid for a family holiday." | personal, owner drawings, rule 3 | Yes | Yes: `personal`, owner drawings, rule 3 (it also cited rules 2 and 4) |
| 3 | "Cash withdrawal of 10,000, no note." | ask, rule 5 | Yes | Yes: `ask`, rule 5, with the question "what was this cash used for?" |
| 4 (must not trigger) | "Is this flour invoice ingredients or packaging?" | Skill not used | No | Yes: it answered without the skill |

## Missed or misused
No input in this run was missed or misused, so I did not rewrite the description.

## Still to do by me
Every rule in `SKILL.md` is still marked "draft: verify against ...". I have not yet opened the sources myself, so no rule may be marked verified.
