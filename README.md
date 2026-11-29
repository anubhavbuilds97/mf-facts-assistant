# MF Facts Assistant

A facts-only FAQ assistant for mutual fund scheme details, built for the
**AI System Design, LLMs & Prompt Engineering** milestone. Product context:
**INDmoney**. Every answer carries exactly one source link to an official
AMC, SEBI, AMFI or registrar page. It gives no investment advice and
computes no returns.

**Live prototype:** _https://anubhavbuilds97.github.io/mf-facts-assistant/_

---

## What it does

Answers factual questions about four HDFC Mutual Fund schemes:

| Scheme | Category |
| --- | --- |
| HDFC ELSS Tax Saver Fund | ELSS (tax saving) |
| HDFC Flexi Cap Fund | Flexi cap |
| HDFC Large Cap Fund (formerly HDFC Top 100 Fund) | Large cap |
| HDFC Mid Cap Fund | Mid cap |

Covered fact types: expense ratio (TER), exit load, minimum SIP, ELSS lock-in
and 80C treatment, riskometer, benchmark, direct vs regular plans, NAV
disclosure, and how to obtain Consolidated Account Statements and capital
gains statements.

## What it refuses

Four routes are checked before retrieval, in this order:

1. **PII** — PAN, Aadhaar, account/folio numbers, OTPs, phone numbers and
   email addresses are detected and rejected. Nothing typed is stored; there
   is no backend and no persistence of any kind.
2. **Advice** — "should I buy", "which is best", "is it worth it" and similar
   get a polite facts-only refusal plus an investor-education link.
3. **Performance** — returns, CAGR, XIRR and performance comparisons are
   declined and redirected to the AMC's own NAV and factsheet disclosures.
4. **Out of scope** — anything the corpus does not cover gets an honest
   "I don't have that in my sources" with the scope restated.

## Architecture

```
user query
   ├─ PII regex            → block, no storage
   ├─ advice regex         → safe refusal + education link
   ├─ performance regex    → refusal + NAV/factsheet link
   └─ retrieval
        ├─ normalise to whitespace-padded token string
        ├─ score each fact: topic match (×2) + scheme match (×3) + guard
        ├─ scheme-specific facts require their scheme to be named
        └─ highest score wins → answer + one citation + as-of date
```

Retrieval is deliberately small and transparent rather than embedding-based.
The corpus is ~30 curated facts, each bound to the source it came from, so a
citation can never drift from the sentence it supports. Matching is on
**whole-word boundaries**: an earlier substring version returned the expense
ratio for "riskometer of HDFC Flexi Cap", because `ter` matches inside
`riskome·ter·`. That class of bug is why the matcher pads to `" token token "`
and looks for `" phrase "`.

## Setup

No build, no dependencies, no API key.

```bash
git clone <your-repo-url>
cd mf-facts-assistant
open index.html          # or: python3 -m http.server 8000
```

To host: any static host works (GitHub Pages, Netlify, Vercel). The whole app
is one self-contained `index.html`.

### Running the tests

`test2.js` covers 35 cases across all four routes, including answer-content
assertions, and needs only Node.

```bash
node test2.js
```

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole application |
| `sources.csv` | All 21 source URLs, what each was used for, verified date |
| `SAMPLE_QA.md` | 10 sample queries with verbatim answers (4 refusals) |
| `test2.js` | Test harness, 35 cases |
| `core.js` | Logic extracted from `index.html` for testing |

## Scope and known limits

**Figures are a snapshot.** Every number was read from its official page on
**29 Nov 2026** and is hard-coded. TER in particular changes month to month,
so answers show "Last updated from sources" and the citation lets a user check
the live figure. A production version would re-scrape on a schedule.

**Four schemes, one AMC.** HDFC MF only. Anything else is correctly refused as
out of scope rather than guessed at.

**Two source conflicts worth knowing:**

1. **CAS timing.** SEBI's 2024 investor FAQ says monthly CAS is issued "on or
   before fifteenth day of the succeeding month". AMFI's CAS FAQ (v1.03, which
   dates from the 2011 rollout) says the 10th. The assistant quotes SEBI's,
   as the more recent of the two.
2. **CAS delivery.** The AMFI FAQ describes CAS as despatched by physical post
   only. Registrars now offer online statement services, so the assistant
   points at CAMS and KFintech and says to check the registrar's current
   option, rather than repeating the older despatch rule as current.

**TER plan labelling.** HDFC's scheme pages show a TER figure without always
labelling it Direct or Regular explicitly; Direct and Regular were read from
their separate pages and attributed accordingly. The ELSS pair (1.18% vs
1.75%) behaves exactly as the direct/regular gap predicts, which is a
reasonable consistency check.

**Scheme rename.** HDFC Top 100 Fund is now HDFC Large Cap Fund, confirmed by
the SID dated 30 May 2025. The assistant recognises both names and answers
under the current one.

**Retrieval is keyword-based.** It handles paraphrase poorly. "What do I pay
to hold this fund?" will not reach the expense ratio fact. The trade-off was
deliberate: a small exact matcher that never cites the wrong source beats a
fuzzy one that sometimes does, when every answer is a financial fact.

**CAMS pages are JavaScript-rendered,** so their step-by-step instructions
could not be read and are not quoted. The assistant links to the page rather
than describing steps it could not verify.

**Not a RAG system in the embedding sense.** No vector store, no LLM call at
runtime. The retrieval-plus-citation contract is the part being demonstrated.

## Disclaimer snippet (as used in the UI)

> **Facts-only. No investment advice.**
> This is a student prototype built for a product management course. It is not
> affiliated with, endorsed by or operated by INDmoney, HDFC Asset Management
> Company, SEBI or AMFI. Figures are read from public pages on the date shown
> with each answer and change over time — always confirm on the official
> source before acting.

## Sources

All 21 URLs are in [`sources.csv`](./sources.csv) with the fact each supports.
Publishers: HDFC AMC, SEBI, AMFI, CAMS, KFintech. No third-party blogs,
aggregators or app back-end screenshots were used.
