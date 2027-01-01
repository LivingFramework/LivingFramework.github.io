# Session Start Protocol — Lindenmoor Health Servicing

> **Made-up example data.** Lindenmoor Health, the people, member codes, premiums, excesses, service targets and events in this example are fictional. Nothing here describes a real insurer, person or policy.

> A context check for AI/agent sessions. Use it to confirm the AI is working from the right project state before important work begins.

---

## Minimum Viable Start

```text
Use the current RUNNING-DOCUMENT.md as the authoritative project state.
Before we begin, confirm:
1. current goal
2. active rules
3. next action
4. any context that seems stale or unclear
```

If the AI cannot access the file, paste or attach it.

---

## Full Session Start

### Step 1 — Load authoritative context

```text
Use these as the authoritative context for this session:
- RUNNING-DOCUMENT.md
- CANONICAL-NUMBERS.md
- any files listed as Active in Files In Play

If your memory, project context, or prior chat conflicts with these files, treat these files as authoritative.
```

### Step 2 — Confirm alignment

```text
Confirm:
1. current project status
2. active rules, including the approval rule
3. authoritative files
4. numbers source
5. what we were working on last
```

### Step 3 — Check for drift

```text
Before proceeding, flag anything that appears stale, contradictory, missing, or risky.
Check that every premium, excess and SLA day you expect to use matches CANONICAL-NUMBERS.md.
Do not silently resolve conflicts by guessing.
```

### Step 4 — Set the session goal

```text
Today I want to [draft a member letter / answer a renewal query / summarise a complaint].
Confirm the plan and name any constraint that may affect the work.
```

---

## Returning After a Break

```text
We have not worked on this for [TIME PERIOD].
Use the current RUNNING-DOCUMENT.md and active project files.
Tell me:
1. where we left off
2. which decisions are active
3. what may be stale now
4. what needs checking before we proceed
```

This matters before each renewal season, because the schedule may have changed.

---

## Red Flags at Session Start

Stop and reset if the AI:

- cannot identify the current goal
- uses numbers not in `CANONICAL-NUMBERS.md`
- quotes £200 as the Plus excess
- relies on memory instead of the current file
- states or implies a claim or coverage decision
- treats a draft as approved

**Reset prompt:**

```text
Stop. Something is misaligned.
Use only the current authoritative files.
Tell me what you see, what conflicts, and what needs updating before we continue.
```

---

## Session End Protocol

```text
Update RUNNING-DOCUMENT.md with:
- what we did
- decisions made
- numbers changed
- files changed
- what is next
- anything that must be checked next session
- which drafts are still waiting for approval
```

---

## The One Rule

Never start important work from unverified context.
