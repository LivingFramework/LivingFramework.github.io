# Example: Rowan Hale — Policy Servicing Team Lead, Lindenmoor Health

> **Made-up example data.** Lindenmoor Health, the people, member codes, premiums, excesses, service targets and events in this example are fictional. Nothing here describes a real insurer, person or policy.

> Fully filled-in LivingFramework governance templates for a UK health insurance policy servicing team that uses AI to draft member letters, renewal replies and complaint summaries.

---

## About This Example

**Who:** Rowan Hale, policy servicing team lead at Lindenmoor Health, a fictional UK health insurer
**Situation:** Leading a small servicing team that uses an AI assistant to draft member letters, answer renewal queries, and summarise complaints for review
**Main challenge:** Keeping every figure current and keeping decisions with people — the AI drafts, a human approves, and the AI never decides claims or coverage
**Governance level:** Level 3 — Partnership Governance (see ADOPTION_LEVELS.md), with FOLDER-STRUCTURE.md added because drafts are kept as files
**Collaboration stage:** Month 4 (rules established, one documented failure already repaired)

---

## The Templates

| File | What It Shows |
|------|--------------|
| [RUNNING-DOCUMENT.md](RUNNING-DOCUMENT.md) | The team's current work, the approval rule, decisions with reversal conditions, and the corrections log |
| [PARTNERSHIP-AGREEMENT.md](PARTNERSHIP-AGREEMENT.md) | The servicing agreement: the AI drafts, Rowan and the team approve, and claims and coverage stay with people |
| [TRUTH-PROTOCOL.md](TRUTH-PROTOCOL.md) | Rules for member-facing drafts: no invented cover promises, no softened complaint summaries |
| [CANONICAL-NUMBERS.md](CANONICAL-NUMBERS.md) | Premium table, excess levels, service level (SLA) days, and last year's deprecated excess |
| [FAILURE-RECOVERY.md](FAILURE-RECOVERY.md) | One worked failure: the AI quotes last year's excess from memory, and STOP → DIAGNOSE → ROLLBACK → NOTE repairs it |
| [SESSION-START-PROTOCOL.md](SESSION-START-PROTOCOL.md) | Session start checks for letters, renewal queries and complaint summaries |
| [FOLDER-STRUCTURE.md](FOLDER-STRUCTURE.md) | The team's folders, with member correspondence kept as read-only inputs |

---

## Key Patterns to Notice

**The approval rule is prominent.** Every member-facing draft stays DRAFT until a person approves it. The AI must get explicit approval before it sends, deletes, publishes, or spends anything. It never decides a claim or confirms coverage.

**Numbers come from one place.** Premiums, excesses and SLA days live in CANONICAL-NUMBERS.md. Last year's Plus excess (£200) is kept in Deprecated Numbers so it can be recognised when it reappears.

**The failure is documented, not hidden.** F-001 shows the AI drafting a renewal reply with last year's Plus excess of £200 instead of the current £250. The repair uses the current CANONICAL-NUMBERS.md, rolls the draft back, and re-checks it in a fresh chat.

**Memory is not authority.** The AI's memory still held last year's figure. The Running Document and CANONICAL-NUMBERS.md win.

---

## What This Example Demonstrates

A servicing team using AI for drafting, with:
- A clear line between drafting and deciding
- Premium, excess and SLA figures that stay consistent across files
- One documented failure with its root cause, repair and rule change
- A folder structure that keeps member correspondence read-only and old drafts archived

---

*Use this as a reference when setting up governance for customer servicing, complaints handling, or any work where an AI drafts and a person must approve before anything is sent.*
