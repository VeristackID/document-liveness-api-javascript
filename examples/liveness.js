// Document liveness: is the document in the photo a genuine original, or a printed copy,
// a screen replay or a document with a swapped portrait? One image per call.
// Usage: node examples/liveness.js [document.jpg ...] [--threshold 0.5] [--json]
//        (default: the doc-passport.jpg sample)
import { basename } from "node:path";
import { parseArgs } from "node:util";
import { client, imageArg, run, show } from "../src/env.js";
import { livenessScores } from "../src/veristack.js";

const { values, positionals } = parseArgs({
  options: { threshold: { type: "string" }, json: { type: "boolean" } },
  allowPositionals: true,
});

run(async () => {
  const vs = client();
  const files = positionals.length ? positionals.map((p) => imageArg(p)) : [imageArg(undefined, "doc-passport.jpg")];

  for (const file of files) {
    const res = await vs.documentLiveness(file, { threshold: values.threshold });
    if (values.json) show("POST /documents/liveness", res);
    const verdict = res.decision === "genuine" ? "GENUINE" : "SUSPECTED ATTACK";
    console.log(`\n${basename(file)}: ${verdict} (threshold ${res.policy?.threshold})`);
    for (const s of livenessScores(res)) {
      const score = s.score === null ? "not checked" : s.score.toFixed(2);
      console.log(`  ${s.flagged ? "FLAG" : s.score === null ? "   -" : "  ok"}  ${s.label.padEnd(22)} ${score}`);
    }
    for (const w of res.warnings ?? []) console.log(`  ! ${w}`);
  }
});
