/**
 * Veristack document liveness API.
 *
 *   POST /documents/liveness   genuine document vs. printed copy, screen replay or swapped portrait
 *
 * One image per call. The result carries a `decision`, per-attack `scores`, the `policy`
 * that was applied (threshold and where it came from) and `warnings`.
 */
import { VeristackCore, toBlob } from "./core.js";

export { VeristackError } from "./core.js";
export * from "./shared/parse.js";

export class Veristack extends VeristackCore {
  /**
   * Is the document in one photo a genuine original?
   * -> { decision: "genuine" | "suspected_attack", flagged: [...], policy,
   *      scores: { portrait_replacement, printed_copy, screen_replay }, warnings }
   * Higher scores mean that attack is less likely; a null score was not checked.
   */
  documentLiveness(image, { threshold } = {}) {
    return this.multipart("/documents/liveness", [["image", image]], { threshold });
  }

  /** Same as documentLiveness, with a base64 string (plain or data URL) sent as JSON. */
  documentLivenessBase64(base64, { threshold } = {}) {
    return this.request("POST", "/documents/liveness", { json: { image: { image_base64: base64 }, threshold } });
  }
}

/**
 * Turn a document liveness result into an outcome for your own flow:
 *   "accept"  a genuine document
 *   "reject"  suspected attack: say which kind(s) were flagged
 * -> { outcome, reason }
 */
export function gate(result) {
  if (result.decision === "genuine") return { outcome: "accept", reason: "The document looks like a genuine original." };
  const flagged = (result.flagged ?? []).map((k) => k.replace(/_/g, " "));
  return { outcome: "reject", reason: flagged.length ? `Suspected attack: ${flagged.join(", ")}.` : "Suspected attack." };
}

/** Read a file into a base64 string, e.g. for documentLivenessBase64(). */
export async function fileToBase64(input) {
  const { blob } = await toBlob(input);
  return Buffer.from(await blob.arrayBuffer()).toString("base64");
}
