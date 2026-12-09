// Send the document photo as base64 in a JSON body instead of a file upload. Handy when
// the image already lives in memory or arrives from a browser or mobile app as a string.
// Usage: node examples/base64.js [document.jpg]
import { client, imageArg, run, show } from "../src/env.js";
import { fileToBase64 } from "../src/veristack.js";

run(async () => {
  const vs = client();
  const b64 = await fileToBase64(imageArg(process.argv[2], "doc-passport.jpg"));
  show("POST /documents/liveness (JSON)", await vs.documentLivenessBase64(b64));
});
