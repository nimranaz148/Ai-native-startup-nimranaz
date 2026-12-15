# Tests for interview-debrief

All inputs are made up. Each ran on 2026-12-16 in a fresh, separate Claude Code session started from the repo folder (`claude -p`, no earlier conversation), and I recorded whether the session loaded the skill.

| # | Input | Should happen | Skill used? | Result matched? |
| --- | --- | --- | --- | --- |
| 1 | "Debrief this. Hypothesis: owners close books late. Notes: asked about last month; 'I did April in June.'" | One confirmed point with the quote | Yes | Yes: one confirmed point with the quote, "question not recorded", empty lists left empty |
| 2 | "Debrief: asked what they pay now; 'nothing, my cousin does it.'" | Asks for the hypothesis | Yes | Yes: it asked for the hypothesis and did not invent one |
| 3 | "Debrief this. Notes: 'I would definitely use an app like that.'" | Marked weak | Yes | Yes: marked as a weak opinion about the future; it also asked for the hypothesis first, which the skill says to do |
| 4 (must not trigger) | "Write me ten questions for a shop owner interview." | Skill not used | No | Yes: it wrote questions without the skill |

## Missed or misused
No input in this run was missed or misused, so I did not rewrite the description. One small thing to watch: for input 3 the session both asked for the hypothesis and gave a provisional sort. That follows the skill, but a stricter description could stop it at the question.
