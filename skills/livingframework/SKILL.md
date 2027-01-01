---
name: livingframework
description: Applies LivingFramework governance to important, long-running, or high-stakes work with an AI or agent. Use when work spans multiple sessions, numbers or file versions matter, mistakes would cost time, money, reputation, or trust, or an agent can read, edit, or create files. Covers choosing the adoption level, session start, authority of the canonical files over memory, Truth Protocol evidence language, the approval rule, FAILURE-RECOVERY, and updating the Running Document.
---

# LivingFramework

The AI needs access to the current authoritative project state. This skill bundles the four core LivingFramework templates and the project `AGENTS.md` template in `references/`. It points to your project's filled-in governance files; it does not replace them.

Find the user's governance files first (in the project root, or in `00-governance/` for a Level 4 setup). If a file cannot be accessed, ask the user to paste or attach it. Never treat blank templates in `references/` as live project state.

## 1. Choose the adoption level

Use the lightest structure that protects the work ([ADOPTION_LEVELS.md](https://github.com/LivingFramework/LivingFramework.github.io/blob/main/optional/ADOPTION_LEVELS.md)):

- **Level 0 — Native AI Only**
- **Level 1 — Light Governance:** `RUNNING-DOCUMENT.md` (optional `SESSION-START-PROTOCOL.md`)
- **Level 2 — Governed Work:** add `CANONICAL-NUMBERS.md`, `FAILURE-RECOVERY.md`, `SESSION-START-PROTOCOL.md`
- **Level 3 — Partnership Governance:** add `PARTNERSHIP-AGREEMENT.md`, `TRUTH-PROTOCOL.md`
- **Level 4 — Agent / Agentic Workflow Governance:** add `FOLDER-STRUCTURE.md`, `AGENTS.md`, and `Agent_Session_Updates.md` if background work runs

If governance feels like bureaucracy, simplify it.

## 2. Session start

Before important work, use the Minimum Viable Start ([SESSION-START-PROTOCOL.md](https://github.com/LivingFramework/LivingFramework.github.io/blob/main/optional/SESSION-START-PROTOCOL.md)):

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

- The user's `RUNNING-DOCUMENT.md` defines the current authoritative state (template: [references/RUNNING-DOCUMENT.md](references/RUNNING-DOCUMENT.md)).
- The user's `CANONICAL-NUMBERS.md` is the authoritative source for figures (template: [references/CANONICAL-NUMBERS.md](references/CANONICAL-NUMBERS.md)). If a number is not there or in an explicitly linked authoritative source, flag that and ask before using it.
- **Memory is not authority.** If memory conflicts with the current Running Document or canonical source, the explicit source wins.

## 4. Truth Protocol

Follow [references/TRUTH-PROTOCOL.md](references/TRUTH-PROTOCOL.md).

- **Uncertainty is labelled.** Separate fact, inference, speculation, and missing data. For important claims, you may also ask for a confidence level — a number, not an adjective (from AWEN).
- **Source matters.** For important claims, identify the file, source, assumption, or reasoning basis.
- **No position change without new evidence.**

## 5. Approval rule

The AI must get explicit approval before it sends, deletes, publishes, or spends anything.

## 6. When something drifts

Use [references/FAILURE-RECOVERY.md](references/FAILURE-RECOVERY.md):

```text
STOP → DIAGNOSE → ROLLBACK → NOTE
```

Do not fix forward until you know what broke. After rollback, re-check the repaired output in a fresh chat that contains only the authoritative files (a separate context avoids confirmation bias; from Niyom).

## 7. Update the Running Document

Update the project's `RUNNING-DOCUMENT.md` when decisions, files, numbers, or rules change. Before closing important work, use the Session End Protocol in [SESSION-START-PROTOCOL.md](https://github.com/LivingFramework/LivingFramework.github.io/blob/main/optional/SESSION-START-PROTOCOL.md).

## Bundled references

- [references/RUNNING-DOCUMENT.md](references/RUNNING-DOCUMENT.md)
- [references/CANONICAL-NUMBERS.md](references/CANONICAL-NUMBERS.md)
- [references/TRUTH-PROTOCOL.md](references/TRUTH-PROTOCOL.md)
- [references/FAILURE-RECOVERY.md](references/FAILURE-RECOVERY.md)
- [references/AGENTS.template.md](references/AGENTS.template.md)

## Optional templates and guides (GitHub)

- [optional/ADOPTION_LEVELS.md](https://github.com/LivingFramework/LivingFramework.github.io/blob/main/optional/ADOPTION_LEVELS.md)
- [optional/SESSION-START-PROTOCOL.md](https://github.com/LivingFramework/LivingFramework.github.io/blob/main/optional/SESSION-START-PROTOCOL.md)
- [optional/PARTNERSHIP-AGREEMENT.md](https://github.com/LivingFramework/LivingFramework.github.io/blob/main/optional/PARTNERSHIP-AGREEMENT.md)
- [optional/FOLDER-STRUCTURE.md](https://github.com/LivingFramework/LivingFramework.github.io/blob/main/optional/FOLDER-STRUCTURE.md)
- [SETUP-GUIDE.md](https://github.com/LivingFramework/LivingFramework.github.io/blob/main/SETUP-GUIDE.md)
