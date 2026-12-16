# Step 5 cleanup

I delete these myself, one at a time, and tick each only after the check shows it is gone.
Run the commands in Command Prompt from `venture\toolkit\cloud-afternoon`.

## Cloudflare

- [x] **Worker `ledger-desk-toolkit`** (this also holds its `DATABASE_URL` secret and its public URL) Deleted by me on 2026-12-16; checked: not in `cf workers list`, URL returns 404.
  - Delete: `npx cf workers delete ledger-desk-toolkit`
  - Check: `npx cf workers list` no longer shows it, and the URL stops answering.
- [x] **Durable Object namespace `Counter`** (with the counters inside; expected to go with the Worker) Gone with the Worker; checked with `cf durable-objects namespaces list`.
  - Check: `npx cf durable-objects namespaces list` shows nothing for `ledger-desk-toolkit`.
- [ ] **Budget alert `ledger-desk-toolkit budget alert 1 USD`** (id `c6de1bff83574a598791ac818d178a1b`)
  - My choice: it costs nothing and warns me about any spend, so I may keep it. If I delete it:
    `npx cf alerting policies delete c6de1bff83574a598791ac818d178a1b`
  - Check: `npx cf alerting policies list`

Not created by this step, so leave it alone: my account's `workers.dev` subdomain.

## Neon

- [x] **Project `ledger-desk-toolkit`** (id `morning-dew-28232322`): the table, the policy, the role `toolkit_worker` and the made-up rows all go with it. Deleted by me on 2026-12-16; checked: not in the project list.
  - Delete: console.neon.tech, open the project, **Settings**, then **Delete project**.
  - Check: the project list no longer shows it.
  - Do not delete any other project, or anything in the Vercel-managed organization.

- [ ] **Second temporary project `ledger-desk-toolkit`** (id `raspy-truth-11834365`), made on 2026-12-17 for the write tests.
  - Delete and check the same way as above.
  - **Not deleted yet (2026-12-17):** I chose to leave it for now. It is on the Free plan and holds only made-up rows.

## On my computer

- [x] Delete `.dev.vars` and `.env.owner` (both ignored by Git, both hold connection strings). Done by the AI on 2026-12-16.
- [ ] Optional: remove the Neon MCP server from Claude Code: `claude mcp remove neon`
- [ ] Optional: sign the Cloudflare CLI out: `npx cf auth logout`
