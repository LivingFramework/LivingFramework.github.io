# Failure Recovery — Lindenmoor Health Servicing

> **Made-up example data.** Lindenmoor Health, the people, member codes, premiums, excesses, service targets and events in this example are fictional. Nothing here describes a real insurer, person or policy.

> What to do when your AI, agent, project files, memory, or workflow state drift.

---

## The Core Protocol

When something goes wrong:

```text
STOP → DIAGNOSE → ROLLBACK → NOTE
```

Do not rush. Do not fix forward until you know what broke.

---

## Failure Taxonomy

| # | Type | What it looks like |
|---|---|---|
| 1 | **Context / Memory Drift** | The AI relies on outdated memory, old project context, or an earlier decision. |
| 2 | **Numerical Drift** | Numbers are reconstructed, guessed, copied from old context, or calculated from stale inputs. |
| 3 | **File / Version Divergence** | The AI edits or references the wrong file; multiple versions become active. |
| 4 | **Governance / Boundary Violation** | The AI ignores stated rules, project boundaries, or authority hierarchy. |
| 5 | **Tool / Connector Drift** | The AI relies on connected data that is stale, incomplete, inaccessible, or misread. |
| 6 | **Background Task Drift** | Scheduled or agentic work runs but is not reconciled with the live project state. |
| 7 | **Sycophancy / Truth Drift** | The AI agrees too readily, softens critique, or changes position without evidence. |
| 8 | **Cross-Domain Interference** | Assumptions from one project or domain leak into another. |

---

## Worked Failure — F-001: Last Year's Excess Quoted From Memory

**Date:** 2026-11-18  
**Type:** 1 Context / Memory Drift, and 2 Numerical Drift  
**Caught by:** Rowan, during review of the draft. The reply had not been sent.

**What happened:**
Member M-3115 asked what excess applies on their Plus policy at renewal. The AI drafted a reply saying: *"Your Plus excess is £200."* £200 was the Plus default excess on the 2025 schedule. The current figure, from the schedule effective 2026-04-01, is £250.

**Draft excerpt (before repair):**

```text
Dear Member M-3115,
Thank you for your renewal query. Your Plus excess is £200.
```

### Step 1 — STOP

Rowan stopped the review and did not edit the sentence straight away.

```text
Stop. Something is misaligned.
Do not generate, edit, move, or modify anything further until we diagnose what happened.
```

### Step 2 — DIAGNOSE

- **Last known good state:** `Renewal-M-3115-Reply-v1-DRAFT.md` before the excess sentence was written.
- **What changed:** An excess figure was added that is not in the current CANONICAL-NUMBERS.md.
- **Context source:** The AI said it remembered £200 from an earlier renewal discussion. That discussion used the 2025 schedule.
- **Authoritative source:** CANONICAL-NUMBERS.md, which lists Plus default excess £250, and lists £200 under Deprecated Numbers.
- **Failure type:** Context / Memory Drift and Numerical Drift.

### Step 3 — ROLLBACK

1. Moved `Renewal-M-3115-Reply-v1-DRAFT.md` to `04-archive/SUPERSEDED-2026-11-18-Renewal-M-3115-Reply-v1-DRAFT.md`.
2. Created `Renewal-M-3115-Reply-v2-DRAFT.md` from the last known good state.
3. Re-read RUNNING-DOCUMENT.md and CANONICAL-NUMBERS.md.
4. Used £250, the current Plus default excess.
5. Re-checked the repaired draft in a fresh chat that contained only the authoritative files (a separate context avoids confirmation bias; from Niyom). The fresh chat confirmed £250 and found no other figures.

**Draft excerpt (after repair):**

```text
Dear Member M-3115,
Thank you for your renewal query. Your Plus excess is £250, unless your policy record shows a different excess level. [FOR ADVISER: confirm the excess level on M-3115's policy record before approval.]
```

The draft stayed DRAFT until Rowan approved it.

### Step 4 — NOTE

- Logged F-001 in the Corrections Log in RUNNING-DOCUMENT.md.
- Added the deprecated £200 entry's note that it was quoted from memory in F-001.
- Added Rule 4, **MEMORY IS NOT AUTHORITY**, to RUNNING-DOCUMENT.md.
- Recorded the decision on 2026-11-19: every figure in a renewal reply must be checked against CANONICAL-NUMBERS.md before review.
- Marked AI memory as Review in Native AI / Agent Context.

---

## Type-Specific Repairs

### Numerical Drift

Find the value in `CANONICAL-NUMBERS.md` or an explicitly linked source. If it is missing, stop and establish the number before using it.

### Governance / Boundary Violation

Re-read active rules. Add a new rule if the same boundary could be crossed again.

Agents can now take real actions, so keep one standing rule: the AI must get your explicit approval before it sends, deletes, publishes, or spends anything.

---

## Warning Signs — Catch Drift Early

Stop before full failure when the AI:

- uses numbers not in the canonical source
- references a superseded decision
- edits or cites the wrong file
- acts from memory when project files say otherwise
- cannot name the authoritative source
- states or implies a claim or coverage decision
- marks a draft as ready to send without a person's approval

---

## Failure History

| Date | Type | What happened | Affected source/file | Resolution | Prevention |
|---|---|---|---|---|---|
| 2026-11-18 | 1 Context / Memory Drift; 2 Numerical Drift | Renewal reply for M-3115 quoted Plus excess £200 instead of £250 | `Renewal-M-3115-Reply-v1-DRAFT.md` | Rolled back to v2 DRAFT with £250; fresh-chat re-check | Figure check against CANONICAL-NUMBERS.md before review; memory is not authority |

---

## The Mindset

Failure is not the enemy. Invisible failure is.

Treat failures as design data. Every visible repair strengthens the system.

**STOP → DIAGNOSE → ROLLBACK → NOTE**
