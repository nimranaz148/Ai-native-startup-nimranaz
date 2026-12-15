# Step 4: Agent Skills

**Done when:** both skills are picked at the right time and the expert rules are checked.

## Status
- Written: `venture/skills/interview-debrief/` and `venture/skills/business-or-personal/`, copied to `.claude/skills/` and `.agents/skills/`.
- Tested on 2026-12-16: each of the 8 inputs (3 that should use a skill and 1 that should not, for each skill) ran in a fresh, separate Claude Code session. All 8 behaved as expected; see each `TESTS.md`.
- No input was missed or misused, so I did not rewrite a description. The checklist item "one input where a skill was missed, and the description I rewrote" is therefore not met, and I am not inventing one.
- **Expert check, partly done.** My country is Pakistan. On 2026-12-16 the AI downloaded the FBR's "Income Tax Ordinance 2001, amended up to 30 June 2022" and read the text for the rules. Four rules now cite their text: rule 2 (section 20(1), "wholly and exclusively for the purposes of business"), rule 3's first sentence (section 21(h), no deduction for "personal expenditures"), rule 4 (section 67, apportion "on any reasonable basis") and rule 5 (section 174(2) and (3), receipts and six years of records).
- **Still not verified:** rule 1 (business entity idea) and the "owner drawings" wording in rule 3. I searched twice more and found no official Pakistani source for either. What I did find, from secondary guides only: in Pakistan a sole proprietorship is not a separate legal person from its owner, so "keep the books apart" is an accounting practice the books must create. I also checked the IFRS for SMEs training module for Section 2 and it does not state the point for a sole proprietor. I am leaving both marked "not verified" instead of claiming otherwise. One official finding: ICAP's Part V Accounting handbook (section 13.2 of its technical release on financial reporting frameworks) says an entity whose law sets no framework "should at least follow AFRS for SSEs issued by the Institute". So the standard to read for a sole proprietor is ICAP's AFRS for SSEs. I could not get its text (ICAP's standards page did not load), so the entity idea and "drawings" stay unverified. Next step: get the AFRS for SSEs text from ICAP (icap.org.pk), or ask an accountant.
- **Verified by me on 2026-12-16:** I opened the FBR file myself and found all four quoted lines: section 20(1) ("wholly and exclusively for the purposes of business"), section 21(h) ("personal expenditures incurred by the person"), section 67 ("apportioned on any reasonable basis") and section 174(2) and (3) (receipts and six years of records). So rules 2, 4 and 5 and the first sentence of rule 3 are "verified by me".
- No accountant has checked any of the rules, and the skill says so.
- The expert skill's rules were drafted by the AI, not written with a real expert.

## Practice questions
Score: 11 out of 11. I answered each one myself in chat; the AI sent them one at a time and scored them against the key afterwards. No domain was missed.

## Reflection
**Learned:** a skill is picked or missed because of its description, not its body, so the description must say what the skill is for and when not to use it. I also learned that an expert rule is only worth trusting when its source is read: I found that section 20(1) and section 21(h) of the Pakistani Income Tax Ordinance back my rules, but two rules had no source.
**Hard:** I have no accountant, so I could only check the rules against the law text, not against a professional's experience. None of my eight tests found a problem, so I had no failure to fix.
**Next on my own:** find a Pakistani source for the owner's drawings rule, and ask an accountant to check all the rules.
