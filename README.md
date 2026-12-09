# Document liveness API for Node.js: detect printed copies, screen replays and swapped portraits on IDs

[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
![Node.js 20+](https://img.shields.io/badge/node-%3E%3D20-339933?logo=node.js&logoColor=white)
[![API docs](https://img.shields.io/badge/docs-veristack.id-155737)](https://veristack.id/docs?utm_source=github&utm_medium=readme&utm_campaign=document-liveness-api-javascript&utm_content=badge#document-liveness)

[![Sign in with GitHub to get a free API key](https://img.shields.io/badge/Free%20API%20key-Sign%20in%20with%20GitHub%20%E2%86%92-155737?style=for-the-badge&logo=github&logoColor=white)](https://veristack.id/api/v1/auth/github?source=gh-doclive-js&next=/account)

**New to Veristack?** [Sign in with GitHub](https://veristack.id/api/v1/auth/github?source=gh-doclive-js&next=/account) and your API key and free starting balance are ready in your account.

Zero-dependency Node.js 20+ client and runnable ES module examples for the [Veristack document liveness API](https://veristack.id/apis/document-liveness?utm_source=github&utm_medium=readme&utm_campaign=document-liveness-api-javascript&utm_content=intro), built on the global `fetch` and `FormData`. Call `documentLiveness()` with a photo of an ID to check that it is a genuine physical original and not a printed copy, a screen replay or a document with a swapped portrait. You get a decision and a score per attack. A local browser demo is included.

Looking for the Python version? See [document-liveness-api-python](https://github.com/veristack-ai/document-liveness-api-python).

**[API reference](https://veristack.id/docs?utm_source=github&utm_medium=readme&utm_campaign=document-liveness-api-javascript&utm_content=quicklinks#document-liveness)** |
**[Try it in the browser](https://veristack.id/playground?utm_source=github&utm_medium=readme&utm_campaign=document-liveness-api-javascript&utm_content=quicklinks)** |
**[Product page](https://veristack.id/apis/document-liveness?utm_source=github&utm_medium=readme&utm_campaign=document-liveness-api-javascript&utm_content=quicklinks)**

| Endpoint | What it does | Client method |
|---|---|---|
| `POST /documents/liveness` | Checks that an ID photo shows a genuine original: scores for portrait replacement, printed copy and screen replay | `documentLiveness(img)`, `documentLivenessBase64(b64)` |

## Setup

Get your API key from your [Veristack account](https://veristack.id/api/v1/auth/github?source=gh-doclive-js&next=/account) (sign in with GitHub), then set it in `.env`.

```bash
cp .env.example .env     # set VERISTACK_API_KEY
```

## Command-line examples

With no arguments, each script uses the images in `samples/`.

```bash
npm run liveness                               # the doc-passport.jpg sample
npm run liveness -- id.jpg --threshold 0.5 --json

npm run gate                                   # accept or reject every doc-*.jpg sample
npm run gate -- id.jpg

npm run base64 -- id.jpg                       # same call, image sent as base64 JSON
```

## Browser demo

The demo runs with your own key. If you do not have one yet, you can [get a free API key by signing in with GitHub](https://veristack.id/api/v1/auth/github?source=gh-doclive-js&next=/account).

```bash
npm run web       # http://localhost:3034
```

Pick a document photo (or one of the specimen samples). The page shows the decision and one score per attack, with flagged attacks highlighted. A higher score means that attack is less likely.

The browser only talks to `web/server.js`, which adds `X-API-Key` and forwards only `/documents/liveness`. The key never reaches the browser.

## Using the client

```js
import { Veristack, gate, livenessScores } from "./src/veristack.js";

const vs = new Veristack({ apiKey: process.env.VERISTACK_API_KEY });

const res = await vs.documentLiveness("id.jpg");
res.decision;                 // "genuine" | "suspected_attack"
livenessScores(res);          // [{ label, score, flagged }], worst first

const { outcome, reason } = gate(res);   // "accept" | "reject"
```

## Reading the results

- The result has a `decision` (`genuine` or `suspected_attack`), the `flagged` attacks, a `scores` object (`portrait_replacement`, `printed_copy`, `screen_replay`), the `policy` that was applied and `warnings`.
- A higher score means that attack is less likely. A `null` score was not checked.
- Send one image per call. For a two-sided ID, check the front and the back separately.
- Document liveness says whether the document is a genuine original. It does not read the data. To read the fields, see the [ID document verification examples](https://github.com/veristack-ai/id-document-verification-api-javascript).
- Pass your own `threshold` once you have test data.
- Errors look like `{"error": {"code", "message"}, "request_id"}`. `401` means a bad key, `402` a balance that is too low and `503` an engine that can't serve the request right now. Quote the `request_id` if you contact support.

The `doc-*.jpg` samples are specimen documents with sample data. See `samples/ATTRIBUTION.txt`.

## FAQ

**How do I check if an ID photo is a screenshot or photocopy in Node.js?**  
Call `vs.documentLiveness(file)`. A `suspected_attack` decision with `printed_copy` or `screen_replay` in `flagged` means the document is not a physical original.

**What is a swapped portrait?**  
The photo on the ID was replaced. The `portrait_replacement` score drops when the portrait does not look original to the document.

**Does it read the data on the ID?**  
No. Reading names, numbers and the MRZ is `POST /documents/read`. You can also run reading, selfie liveness and face matching in one call with `POST /verify`.

## Learn more

- [Product page](https://veristack.id/apis/document-liveness?utm_source=github&utm_medium=readme&utm_campaign=document-liveness-api-javascript&utm_content=learn-more)
- [Guide: Read an ID document and its MRZ](https://veristack.id/guides/read-id-document-mrz?utm_source=github&utm_medium=readme&utm_campaign=document-liveness-api-javascript&utm_content=learn-more)
- [KYC onboarding use case](https://veristack.id/use-cases/kyc-onboarding?utm_source=github&utm_medium=readme&utm_campaign=document-liveness-api-javascript&utm_content=learn-more)
- [API reference](https://veristack.id/docs?utm_source=github&utm_medium=readme&utm_campaign=document-liveness-api-javascript&utm_content=learn-more#document-liveness)
- [Pricing](https://veristack.id/pricing?utm_source=github&utm_medium=readme&utm_campaign=document-liveness-api-javascript&utm_content=learn-more)

## Other Veristack examples

| API | JavaScript | Python | Go | Ruby |
|---|---|---|---|---|
| Face recognition | [JavaScript](https://github.com/veristack-ai/face-recognition-api-javascript) | [Python](https://github.com/veristack-ai/face-recognition-api-python) | [Go](https://github.com/veristack-ai/face-recognition-api-go) | [Ruby](https://github.com/veristack-ai/face-recognition-api-ruby) |
| Face liveness | [JavaScript](https://github.com/veristack-ai/face-liveness-api-javascript) | [Python](https://github.com/veristack-ai/face-liveness-api-python) | [Go](https://github.com/veristack-ai/face-liveness-api-go) | [Ruby](https://github.com/veristack-ai/face-liveness-api-ruby) |
| ID document verification | [JavaScript](https://github.com/veristack-ai/id-document-verification-api-javascript) | [Python](https://github.com/veristack-ai/id-document-verification-api-python) | [Go](https://github.com/veristack-ai/id-document-verification-api-go) | [Ruby](https://github.com/veristack-ai/id-document-verification-api-ruby) |
| Document liveness | **this repo** | [Python](https://github.com/veristack-ai/document-liveness-api-python) | [Go](https://github.com/veristack-ai/document-liveness-api-go) | [Ruby](https://github.com/veristack-ai/document-liveness-api-ruby) |
| Synthetic test documents | [JavaScript](https://github.com/veristack-ai/synthetic-test-documents-api-javascript) | [Python](https://github.com/veristack-ai/synthetic-test-documents-api-python) | [Go](https://github.com/veristack-ai/synthetic-test-documents-api-go) | [Ruby](https://github.com/veristack-ai/synthetic-test-documents-api-ruby) |

## About Veristack

[Veristack](https://veristack.id/?utm_source=github&utm_medium=readme&utm_campaign=document-liveness-api-javascript&utm_content=about) provides developer APIs for face recognition, face liveness,
ID document verification, document liveness and synthetic test documents, all behind one API key.
Questions or integration help: [veristack.id](https://veristack.id/?utm_source=github&utm_medium=readme&utm_campaign=document-liveness-api-javascript&utm_content=contact).

Ready to build? [Get your free API key with GitHub](https://veristack.id/api/v1/auth/github?source=gh-doclive-js&next=/account).
