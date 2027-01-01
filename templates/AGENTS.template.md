# AGENTS.md — LivingFramework Project Template

Copy this file to the root of **your own project** as `AGENTS.md`, and adjust the paths below if your governance files live in a subfolder (for example, `00-governance/` in a Level 4 setup).

This file points AI agents to your LivingFramework governance files. It does not replace them. If a rule here and a governance file ever differ, the governance file wins. For every important domain, there should be exactly one active authoritative source.

## Session start

Before important work, follow the Minimum Viable Start in `SESSION-START-PROTOCOL.md` (from `optional/SESSION-START-PROTOCOL.md` if you use the full set):

```text
Use the current RUNNING-DOCUMENT.md as the authoritative project state.
Before we begin, confirm:
1. current goal
2. active rules
3. next action
4. any context that seems stale or unclear
```

Then read the files listed as Active in Files In Play in your project's filled-in `RUNNING-DOCUMENT.md`.

## Authority

- Your project's filled-in `RUNNING-DOCUMENT.md` defines the current authoritative state (never treat a blank template as live project state).
- Your project's filled-in `CANONICAL-NUMBERS.md` is the authoritative source for figures. If a number is not there or in an explicitly linked authoritative source, flag that and ask before using it.
- **Memory is not authority.** If memory conflicts with the current Running Document or canonical source, the explicit source wins.
- If native memory or project context conflicts with the Running Document, the Running Document wins until updated.

## Approval rule

The AI must get your explicit approval before it sends, deletes, publishes, or spends anything.

## Files (if using the Level 4 folder layout)

If your project uses the `optional/FOLDER-STRUCTURE.md` layout (`00-governance/`, `01-inputs/`, `04-archive/`):

- **Archive rather than delete.** Move old versions of important files to `04-archive/`.
- **`01-inputs/` is read-only.** The AI may read these, but should not overwrite them.
- Before important work, confirm you are using the current governance files in `00-governance/`.

## Background work

If an agent or scheduled tasks can work between live sessions, log changes in `Agent_Session_Updates.md`. At the start of a live session, check it for changes since the last live session, and summarise what changed, which files were affected, and what needs human review. Background work must be reconciled. Otherwise it becomes parallel drift.

## When something drifts

Use `FAILURE-RECOVERY.md`:

```text
STOP → DIAGNOSE → ROLLBACK → NOTE
```

Do not fix forward until you know what broke.

## Where to read more

- [LivingFramework README](https://github.com/LivingFramework/LivingFramework.github.io/blob/main/README.md) — what LivingFramework is and how to start
- [Adoption Levels](https://github.com/LivingFramework/LivingFramework.github.io/blob/main/optional/ADOPTION_LEVELS.md) — choose the lightest structure that protects the work
- [Setup Guide](https://github.com/LivingFramework/LivingFramework.github.io/blob/main/SETUP-GUIDE.md) — using the files with any AI tool or workspace
