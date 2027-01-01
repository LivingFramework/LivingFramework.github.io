---
name: livingframework
description: Applies LivingFramework governance to important, long-running, or high-stakes work with an AI or agent. Use when work spans multiple sessions, numbers or file versions matter, mistakes would cost time, money, reputation, or trust, or an agent can read, edit, or create files. Covers choosing the adoption level, session start, authority of the canonical files over memory, Truth Protocol evidence language, the approval rule, FAILURE-RECOVERY, and updating the Running Document.
---

# LivingFramework

The AI needs access to the current authoritative project state. This skill points to the governance files. It does not replace them.

Find the governance files first. In a Level 4 setup they are in `00-governance/`. If a file cannot be accessed, ask the user to paste or attach it.

## 1. Choose the adoption level

Use `ADOPTION_LEVELS.md`. Use the lightest structure that protects the work.

- Level 0 — Native AI Only
- Level 1 — Light Governance: `RUNNING-DOCUMENT.md` (optional `SESSION-START-PROTOCOL.md`)
- Level 2 — Governed Work: add `CANONICAL-NUMBERS.md`, `FAILURE-RECOVERY.md`, `SESSION-START-PROTOCOL.md`
- Level 3 — Partnership Governance: add `PARTNERSHIP-AGREEMENT.md`, `TRUTH-PROTOCOL.md`
- Level 4 — Agent / Agentic Workflow Governance: add `FOLDER-STRUCTURE.md`, and `Agent_Session_Updates.md` if background work runs

If governance feels like bureaucracy, simplify it.

## 2. Session start

Before important work, use the Minimum Viable Start from `SESSION-START-PROTOCOL.md`:

```text
Use the current RUNNING-DOCUMENT.md as the authoritative project state.
Before we begin, confirm:
1. current goal
2. active rules
3. next action
4. any context that seems stale or unclear
```

For important, high-stakes, stale, or multi-file work, use the Full Session Start. Never start important work from unverified context.

## 3. Authority

- `RUNNING-DOCUMENT.md` defines the current authoritative state.
- `CANONICAL-NUMBERS.md` is the authoritative source for figures. If a number is not there or in an explicitly linked authoritative source, flag that and ask before using it.
- **Memory is not authority.** If memory conflicts with the current Running Document or canonical source, the explicit source wins.

## 4. Truth Protocol

Follow `TRUTH-PROTOCOL.md`.

- **Uncertainty is labelled.** Separate fact, inference, speculation, and missing data. For important claims, you may also ask for a confidence level — a number, not an adjective (from AWEN).
- **Source matters.** For important claims, identify the file, source, assumption, or reasoning basis.
- **No position change without new evidence.**

## 5. Approval rule

The AI must get explicit approval before it sends, deletes, publishes, or spends anything.

## 6. When something drifts

Use `FAILURE-RECOVERY.md`:

```text
STOP → DIAGNOSE → ROLLBACK → NOTE
```

Do not fix forward until you know what broke. After rollback, re-check the repaired output in a fresh chat that contains only the authoritative files (a separate context avoids confirmation bias; from Niyom).

## 7. Update the Running Document

Update `RUNNING-DOCUMENT.md` when decisions, files, numbers, or rules change. Before closing important work, use the Session End Protocol in `SESSION-START-PROTOCOL.md`.

## Files this skill points to

- `ADOPTION_LEVELS.md`
- `SESSION-START-PROTOCOL.md`
- `RUNNING-DOCUMENT.md`
- `CANONICAL-NUMBERS.md`
- `TRUTH-PROTOCOL.md`
- `FAILURE-RECOVERY.md`
- `FOLDER-STRUCTURE.md` (Level 4)
- `AGENTS.md`
- `SETUP-GUIDE.md`
