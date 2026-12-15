# Step 1: Your founder workspace

**Done when:** my `venture/` folder exists, the AI cannot commit or push, my bio has been graded and improved, and I have read every line of the diff.

## Words
- **Fork:** my own copy of the academy repo on GitHub.
- **Clone:** that copy on my computer.
- **Diff:** exactly which lines were added or removed.
- **Commit:** a saved snapshot, made by me after reading the diff.
- **Push:** sending my commits to GitHub.

## What the AI may do
- Blocked (`.claude/settings.local.json`, git-ignored): `git commit`, `git push`, setting secrets.
- Asks first: deploy, rollback, delete, remote database migration.
- Everything else follows the permission mode I choose in Claude Code. No extra allow rules.

## Founder bio: Gilsdorf rounds
My brief (four parts) came from my chat answers: who I am, who reads it, what I have not done, and a one-page plain-English format. The AI graded its own draft, so these grades are a first check, not a verdict.

I wrote one draft and graded it once. I did not run three rounds, because the only way to raise the "Specific" grade is to add facts about me that I have not given.

| Round | Clear | Specific | Honest | Evidence |
| --- | --- | --- | --- | --- |
| 1 | 9 | 7 | 9.5 | Clear: one page, short sections, plain English. Specific: names my skills, hours and budget, but gives no past project or background. Honest: the problem is marked as an untested guess, "Why me" says "I do not know yet", and the "have not done" list is there. |

What would raise "Specific": one real past project, and my background, in my own words. I have not added them.

## Co-founder interview
Done in short form in chat, not as ten separate questions. I answered who the customers are (book shops in Urdu Bazar), the problem, what they do now (paper registers), why I am building it, where the first customers are and what could prove me wrong (shopkeepers who will not pay). "Why me" and how big the loss is are still open, and I have not yet watched a shopkeeper. The decision log has the five-line summary, the unknowns and a warning that nothing here is tested.

## Open
- The ten practice questions (answered without AI) and my reflection.

## Practice questions
Score: 9 out of 11. I answered each one myself in chat; the AI sent the questions one at a time and scored them against the key afterwards.
Missed: question 1 (I chose a nightly backup; the answer is reading the diff before committing) and question 4 (I chose giving the agent real records; the answer is checking every figure against its source plus a second AI's independent review).
Both misses are Domain 1, The AI-Native Founder's Toolkit (1.1 Working with an AI Teammate Under Human Control). Re-read: Key concepts.

## Reflection
**Learned:** an instruction to the AI is a request, not a permission, so commits and pushes must be blocked by settings and by me reading every diff. I also learned that a draft's grade is only trustworthy if I check its figures against the source.
**Hard:** I missed two practice questions. I thought a backup protects me, but it only helps after a mistake. I also thought giving the AI real records was enough to stop invented figures, but I still have to check them and get an independent review.
**Next on my own:** practise reading a git diff line by line, and learn how to ask a second AI from another company to review my work without showing it my grades.
