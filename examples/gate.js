// A document gate for your upload flow: accept a genuine document, or reject it and
// say which attack was flagged (printed copy, screen replay or swapped portrait).
// Usage: node examples/gate.js [document.jpg ...]   (default: every doc-*.jpg sample)
import { readdirSync } from "node:fs";
import { basename } from "node:path";
import { SAMPLES_DIR, client, imageArg, run } from "../src/env.js";
import { gate } from "../src/veristack.js";

run(async () => {
  const vs = client();
  const args = process.argv.slice(2);
  const files = args.length
    ? args.map((p) => imageArg(p))
    : readdirSync(SAMPLES_DIR).filter((f) => f.startsWith("doc-")).map((f) => imageArg(f));

  for (const file of files) {
    const { outcome, reason } = gate(await vs.documentLiveness(file));
    console.log(`${outcome.toUpperCase().padEnd(7)} ${basename(file).padEnd(28)} ${reason}`);
  }
});
