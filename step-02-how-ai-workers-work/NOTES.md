# Step 2: How AI Workers work

**Done when:** my tiny worker calls its tool, stops for a clear reason, writes a trace with costs, and its tests run with no key.

## Status
- Built: `venture/toolkit/tiny-worker/` (one tool, turn cap 5, cost cap $0.05).
- Real run on 2026-12-15 with `claude-opus-5-5`: 2 calls, the model asked for `lookupCategories`, then answered "Ingredients (cost of goods)". Cost $0.0138 (`trace.json`).
- Tests: 3 pass from the recorded answers in `fixtures/recorded.json`, run with no key. Breaking the turn cap made the cap test fail, and restoring it made it pass.
- The cost cap is checked after each call, so one call can go slightly over it.
- The server-side model fallback is not used, to keep the loop short.
- My key is only in the git-ignored `.env`. Console spending limit: set by me (the step-0 budget is $1 a month).

## Commands
`npm test`, `npm run typecheck`, `npm start` (from the worker folder; `npm start` costs money).

## The six words, in my own words
- **Model:** The AI "brain" that reads text and writes a response, like Claude or GPT. It has learned patterns from huge amounts of text, and it has no memory of you unless you give it context.
- **Token:** A small piece of text, roughly a short word or part of one. Models read and write in tokens, and usage, cost and context limits are all counted in tokens.
- **Tool:** Something the model can use to act beyond writing text, such as reading a file, searching the web, running a command or saving a record. The model decides when to use it, and the tool does the actual work.
- **Agent loop:** The cycle an agent repeats: look at the goal, decide the next step, use a tool, read the result, and decide again. It keeps going until the task is done or it needs a human.
- **MCP server:** A standard connector that gives an AI access to an app or data source, such as Gmail, Notion or a database, through a defined set of tools. It lets you plug the same app into different AI tools without custom code each time.
- **AI Worker:** An agent set up to do one defined job repeatedly, with its own instructions, tools and limits, like a staff member for a task. For example, Ledger Desk would sort a shopkeeper's daily sales and expenses and show a summary for a human to approve.

Check by the AI: all six are right. One precision for "tool": in my own worker the model only asks for the tool, and my code runs it and sends the result back. My loop stops for three reasons: the model's answer, five turns, or five cents.

## Practice questions
Score: 11 out of 11. I answered each one myself in chat; the AI sent them one at a time and scored them against the key afterwards. No domain was missed.
One honest note: the AI added a hint to question 9 ("your own worker followed this order") before I answered, which it should not have. I answered it correctly, but I count that one as helped.

## What I skipped
The step's "ask me five questions" co-founder prompt: I answered the six words and the eleven practice questions instead. The AI also walked me through my own trace, but did not quiz me on it.

## Reflection
**Learned:** An AI worker is a loop. The model never runs a tool itself. It only returns a request for one, and my own code validates the input, runs the tool, and sends the result back in the next call. My code, not the prompt, has to stop the loop, using a turn cap and a dollar cap that are enforced in code.

**Hard:** I had to work out how to keep my API key in a git-ignored .env file, with a placeholder .env.example committed, and out of the chat. I only understood the loop properly after reading my own trace.

**Next on my own:** Learn to read a trace to find why a run is slow or expensive, by checking tokens per call, repeated tool calls, and slow tool calls. Learn to compare two models on the same job by cost per correct result, not price per token.
