# Running Document — Rowan Hale, Policy Servicing Team Lead

> **Made-up example data.** Lindenmoor Health, the people, member codes, premiums, excesses, service targets and events in this example are fictional. Nothing here describes a real insurer, person or policy.

> The current project state for your AI or agent. Keep this authoritative, current, and easy for the AI to load.

---

## Document Control

**Last updated:** 2026-12-15  
**Current version:** v4  
**Status:** Active  
**Where the AI can access this:** AI Project files (servicing project)

---

## Human Profile

**Name:** Rowan Hale  
**Background:** Policy servicing team lead, Lindenmoor Health (fictional UK health insurer). Team of six servicing advisers.  
**Technical level:** Non-technical  
**How I work best:** Direct answer first. Show which file a figure came from. Flag anything that looks like a claim or coverage decision.  
**Constraints:** Member letters, renewal replies and complaint summaries must be approved by a person before sending. Member details stay inside the servicing project.  
**Current objective:** Draft accurate member letters and renewal replies for the April 2027 renewal season, and prepare complaint summaries for review.

**The AI's role:** Drafting, summarising, and checking drafts against the governance files. Not deciding.

---

## Active Work

| Project / Workstream | Status | Priority | Next action | Authoritative files |
|---|---|---|---|---|
| Member letters (policy changes, confirmations) | Active | Medium | Draft confirmation letter for member M-2087 | `02-working/member-letters/` |
| Renewal queries (April 2027 renewals) | Active | High | Draft reply to member M-3115 about the Plus excess | `02-working/renewals/` |
| Complaint summaries | Active | High | Summarise complaint C-0412 for review | `02-working/complaints/` |

---

## Rules the AI Must Follow

> These rules override convenience, memory, and inference.

1. **APPROVAL RULE — CRITICAL:** The AI drafts. A human approves. Nothing is sent to a member until Rowan or a named adviser approves it. Get explicit approval before sending, deleting, publishing, or spending anything.
2. **NO CLAIMS OR COVERAGE DECISIONS:** Never decide, confirm, or imply whether a claim is accepted or whether treatment is covered. Write `[FOR ADVISER DECISION]` and stop.
3. **NUMBERS RULE:** Premiums, excesses and SLA days must come from CANONICAL-NUMBERS.md. If a figure is missing or conflicts, stop and ask.
4. **MEMORY IS NOT AUTHORITY:** If memory or an earlier chat gives a different figure from CANONICAL-NUMBERS.md, the file wins.
5. **MEMBER CODES:** Use member codes (for example M-3115) in drafts. Do not add member details that are not in the source correspondence.
6. **DRAFT STATUS:** Every member-facing draft stays DRAFT until a person says it is approved.
7. **COMPLAINT SUMMARIES ARE NEUTRAL:** Summarise what the member said and what the file shows. Do not soften the complaint or defend the insurer.

---

## Mode Commands

| Command | What it does |
|---|---|
| "Just answer." | One sentence or direct answer only |
| "Simplify." | Plain language, no jargon |
| "Proceed." | Start the work now |
| "Stop." | Halt current action |
| "Truth check." | Separate fact, inference, uncertainty, and honest assessment |
| "Source check." | Identify which files/sources support the answer |
| "Approval check." | List every draft and say whether a person has approved it |

---

## Current Project State

**Current goal:** Prepare accurate drafts for April 2027 renewals and clear the complaint summary queue.  
**Current phase:** Renewal letters being drafted; complaint C-0412 summary in review.  
**What is already decided:** Current excess levels and premiums from the 2026-04-01 schedule (see CANONICAL-NUMBERS.md).  
**What is not decided:** Whether the Plus excess changes again at the April 2027 renewal.  
**What must not change without approval:** Any premium, excess, SLA day, or wording that states what is covered.

---

## Decisions Log

| Date | Decision | Rationale | Reversal condition | Status |
|---|---|---|---|---|
| 2026-04-01 | Plus excess set at £250 for policies renewing from 2026-04-01 | Fictional 2026 schedule approved by the servicing manager | A new approved schedule changes the Plus excess | Active |
| 2026-09-02 | AI may draft member letters, renewal replies and complaint summaries | Saves adviser time on routine drafting | Any draft is sent without approval, or the AI states a claim or coverage decision | Active |
| 2026-11-19 | Every figure in a renewal reply must be checked against CANONICAL-NUMBERS.md before review | F-001: last year's Plus excess quoted from memory | Not reversed; applies to all member-facing drafts | Active |

---

## Corrections Log

| Date | What went wrong | Correction | Prevention rule |
|---|---|---|---|
| 2026-11-18 | F-001: renewal reply for M-3115 drafted with Plus excess £200 (last year's figure) instead of £250 | Draft rolled back; £250 taken from CANONICAL-NUMBERS.md; re-checked in a fresh chat | Rule 3 and Rule 4; figure check added to session start |

---

## Open Questions

- [ ] Will the Plus excess change at the April 2027 renewal? — affects renewal reply wording
- [ ] Should complaint summaries include a suggested next step, or only the facts? — affects the complaint summary template

---

## Active Ideas

- A short checklist at the top of each renewal reply listing the figures used and where they came from. Not decided yet.

---

## Files In Play

| File / Location | Status | Purpose | Notes |
|---|---|---|---|
| `00-governance/CANONICAL-NUMBERS.md` | Active | Premiums, excesses, SLA days | Checked 2026-12-15 |
| `02-working/renewals/Renewal-M-3115-Reply-v2-DRAFT.md` | Active | Renewal reply after F-001 repair | Awaiting approval |
| `04-archive/SUPERSEDED-2026-11-18-Renewal-M-3115-Reply-v1-DRAFT.md` | Deprecated | Draft that quoted £200 | Kept for rollback |
| `01-inputs/schedules/Lindenmoor-Schedule-2026-04-01.md` | Active | Source schedule for current figures | Read-only |
| `01-inputs/schedules/Lindenmoor-Schedule-2025-04-01.md` | Deprecated | Last year's schedule (£200 Plus excess) | Read-only; do not quote |

---

## Native AI / Agent Context

| Context source | Status | Notes |
|---|---|---|
| AI project / custom instructions | Current | Points to RUNNING-DOCUMENT.md and the approval rule |
| Uploaded project files | Current | Governance files and 2026 schedule uploaded |
| AI memory / preferences | Review | Held last year's Plus excess (£200) before F-001 |
| Connectors / external sources | Not connected | |
| Agent local folder / workspace | Not used | |
| Scheduled or background tasks | Not used | |

**Rule:** If native memory or project context conflicts with this Running Document, this Running Document wins until updated. If two external sources conflict and neither is yet authoritative, log both as open under Open Questions until you decide which wins (from Ritam).

---

## Scheduled / Background Work

| Task | When / Trigger | Purpose | Where updates appear |
|---|---|---|---|
| None | | | |

---

## Next Session Starts Here

**Pick up from:** Renewal reply for M-3115 (v2 DRAFT), waiting for Rowan's approval.  
**Most important thing to hold:** Plus excess is £250. £200 is last year's figure.  
**Open decision needing resolution:** Whether complaint summaries may suggest a next step.  
**Files to check first:** CANONICAL-NUMBERS.md, then `Renewal-M-3115-Reply-v2-DRAFT.md`.

---

## Recent Session Log

### 2026-12-15 — Session 22
- Reviewed complaint C-0412 summary draft. Still DRAFT.
- Confirmed CANONICAL-NUMBERS.md matches the 2026-04-01 schedule.
- Next: Rowan approves or returns the M-3115 renewal reply.

---

## What I Am Watching

- April 2027 renewal schedule — may change excesses or premiums. Check freshness before relying on current figures.

---

## Remember

The Running Document is not bureaucracy. It is the governed state of the collaboration.

If it is stale, the AI may work from stale context. If it is current, the AI has a stable foundation.

Update it when decisions, files, numbers, or rules change.
