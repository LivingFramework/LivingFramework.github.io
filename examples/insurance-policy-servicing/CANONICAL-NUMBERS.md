# Canonical Numbers — Lindenmoor Health Servicing

> **Made-up example data.** Lindenmoor Health, the people, member codes, premiums, excesses, service targets and events in this example are fictional. Nothing here describes a real insurer, person or policy.

> The single source of numeric truth for this collaboration.

---

## How to Use This Document

**Human:** Add numbers here as they become established. Date each entry. Mark deprecated numbers when they change; do not silently delete them.

**The AI:** Before using figures in calculations, plans, claims, or deliverables, check this file or the linked authoritative source. Do not reconstruct numbers from memory or old chat context.

**Context check prompt:**
> "Use CANONICAL-NUMBERS.md as the authoritative source for figures. If a figure is missing, stale, or conflicts with another source, stop and ask."

---

## Authority Rules

1. One number, one authoritative location.
2. Every important number needs a source, date, or status.
3. If numbers conflict, do not average, infer, or choose the plausible one.
4. Deprecated numbers stay visible in the Deprecated section.
5. Calculated values must show the formula and inputs.
6. Native AI memory never overrides this document.

---

## Financial Numbers

> Monthly premiums by plan and excess level, from the fictional schedule effective 2026-04-01.

| Label | Value | Date established | Source / notes | Status |
|---|---|---|---|---|
| Core monthly premium, excess £500 | £38.00 | 2026-04-01 | Lindenmoor-Schedule-2026-04-01.md | Active |
| Core monthly premium, excess £250 | £44.00 | 2026-04-01 | Lindenmoor-Schedule-2026-04-01.md | Active |
| Core monthly premium, excess £100 | £51.00 | 2026-04-01 | Lindenmoor-Schedule-2026-04-01.md | Active |
| Plus monthly premium, excess £500 | £52.00 | 2026-04-01 | Lindenmoor-Schedule-2026-04-01.md | Active |
| Plus monthly premium, excess £250 | £59.00 | 2026-04-01 | Lindenmoor-Schedule-2026-04-01.md | Active |
| Plus monthly premium, excess £100 | £67.00 | 2026-04-01 | Lindenmoor-Schedule-2026-04-01.md | Active |
| Premier monthly premium, excess £500 | £71.00 | 2026-04-01 | Lindenmoor-Schedule-2026-04-01.md | Active |
| Premier monthly premium, excess £250 | £79.00 | 2026-04-01 | Lindenmoor-Schedule-2026-04-01.md | Active |
| Premier monthly premium, excess £100 | £88.00 | 2026-04-01 | Lindenmoor-Schedule-2026-04-01.md | Active |

Premiums are for one adult member. Any other premium must be confirmed by an adviser.

---

## Project Numbers

> Excess levels.

| Label | Value | Date established | Source / notes | Status |
|---|---|---|---|---|
| Excess level 1 | £100 | 2026-04-01 | Lindenmoor-Schedule-2026-04-01.md | Active |
| Excess level 2 | £250 | 2026-04-01 | Lindenmoor-Schedule-2026-04-01.md; default Plus excess | Active |
| Excess level 3 | £500 | 2026-04-01 | Lindenmoor-Schedule-2026-04-01.md | Active |
| Plus default excess | £250 | 2026-04-01 | Unless the member's policy record shows another excess level | Active |

---

## Dates and Deadlines

> Service level (SLA) targets used by the servicing team. These are the team's own fictional targets.

| Label | Date / Duration | Date established | Notes | Status |
|---|---|---|---|---|
| Current schedule effective date | 2026-04-01 | 2026-04-01 | Figures above apply from this date | Active |
| Member letter reply | 3 working days | 2026-04-01 | Team SLA | Active |
| Renewal query reply | 5 working days | 2026-04-01 | Team SLA | Active |
| Complaint acknowledgement | 2 working days | 2026-04-01 | Team SLA | Active |
| Complaint summary ready for review | 5 working days | 2026-09-02 | Team SLA | Active |
| Next renewal season | April 2027 | 2026-09-02 | Schedule may change; check before quoting | Active |

---

## Rates and Constants

| Label | Value | Date established | Source / notes | Status |
|---|---|---|---|---|
| Months in a policy year | 12 | 2026-04-01 | Used for annual premium calculations | Active |

---

## Calculated Values

| Label | Value | Formula | Inputs checked date | Notes | Status |
|---|---|---|---|---|---|
| Plus annual premium, excess £250 | £708.00 | £59.00 × 12 | 2026-12-15 | One adult member | Active |
| Core annual premium, excess £500 | £456.00 | £38.00 × 12 | 2026-12-15 | One adult member | Active |
| Premier annual premium, excess £100 | £1,056.00 | £88.00 × 12 | 2026-12-15 | One adult member | Active |

**The AI's rule for calculated values:** Recalculate from canonical inputs if any input has changed. Do not reuse an old result just because it appears in memory or a prior session.

---

## Linked Authoritative Sources

| Source | What it governs | Access method | Last checked | Notes |
|---|---|---|---|---|
| `01-inputs/schedules/Lindenmoor-Schedule-2026-04-01.md` | Premiums and excess levels | Project file | 2026-12-15 | Current schedule |
| Member policy record | Which excess level a member chose | Adviser lookup only | | The AI does not access policy records |

---

## Deprecated Numbers

| Label | Old value | Replaced by | Date deprecated | Reason |
|---|---|---|---|---|
| Plus default excess (2025 schedule) | £200 | £250 | 2026-04-01 | 2026 schedule changed the Plus default excess. Quoted from memory in F-001. |
| Plus monthly premium, excess £200 (2025 schedule) | £55.00 | £59.00 (Plus, excess £250) | 2026-04-01 | 2025 schedule replaced |

---

## When to Update This Document

Add or update when:

- a budget, target, date, or metric is established
- a number appears in a deliverable
- a calculation is used more than once
- a linked spreadsheet or source changes
- The AI uses or proposes a number not already canonical
- you find yourself explaining the same figure repeatedly

Do not update without dating the change.

---

## The Core Rule

**One number, one place, one truth.**

If the AI uses a figure not in this document or an explicit linked source, stop and add it before proceeding.
