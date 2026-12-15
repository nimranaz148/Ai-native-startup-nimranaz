import { mkdirSync, writeFileSync } from "node:fs";
import Anthropic from "@anthropic-ai/sdk";
import { runWorker } from "./loop.ts";

process.loadEnvFile(new URL("../.env", import.meta.url));
const client = new Anthropic();

const task =
  process.argv[2] ?? "Suggest a category for the bank line 'METRO FLOUR SUPPLY 4,250.00 DR' and say why";
const result = await runWorker(task, (params) => client.messages.create(params));

const { responses, ...trace } = result;
mkdirSync(new URL("../fixtures/", import.meta.url), { recursive: true });
writeFileSync(new URL("../trace.json", import.meta.url), JSON.stringify({ task, ...trace }, null, 2) + "\n");
writeFileSync(new URL("../fixtures/recorded.json", import.meta.url), JSON.stringify(responses, null, 2) + "\n");
console.log(result.answer);
console.log(`Stopped: ${result.stoppedBecause}. Calls: ${result.calls.length}. Cost: $${result.totalCostUsd.toFixed(4)}`);
