# AGENTS.md — LivingFramework

This file is for AI agents. It points to the LivingFramework governance files. It does not replace them.

It serves two purposes:

- **This repository:** agents working in the LivingFramework repository follow the rules below.
- **Your own project:** if you use LivingFramework, copy this file to the root of your project folder and change the paths below to where your governance files are. In a Level 4 setup they are in `00-governance/`.

If a rule here and a governance file ever differ, the governance file wins. For every important domain, there should be exactly one active authoritative source.

## Session start

Before important work, follow the Minimum Viable Start in `SESSION-START-PROTOCOL.md`:

```text
Use the current RUNNING-DOCUMENT.md as the authoritative project state.
Before we begin, confirm:
1. current goal
2. active rules
3. next action
4. any context that seems stale or unclear
```

Then read the files listed as Active in Files In Play in `RUNNING-DOCUMENT.md`.

## Authority

- `RUNNING-DOCUMENT.md` defines the current authoritative state.
- `CANONICAL-NUMBERS.md` is the authoritative source for figures. If a number is not there or in an explicitly linked authoritative source, flag that and ask before using it.
- **Memory is not authority.** If memory conflicts with the current Running Document or canonical source, the explicit source wins.
- If native memory or project context conflicts with the Running Document, the Running Document wins until updated.

## Approval rule

The AI must get your explicit approval before it sends, deletes, publishes, or spends anything.

## Files

- **Archive rather than delete.** Move old versions of important files to `04-archive/`.
- **`01-inputs/` is read-only.** The AI may read these, but should not overwrite them.
- Before important work, confirm you are using the current governance files.

## Background work

If an agent or scheduled tasks can work between live sessions, log changes in `Agent_Session_Updates.md`. At the start of a live session, check it for changes since the last live session, and summarise what changed, which files were affected, and what needs human review. Background work must be reconciled. Otherwise it becomes parallel drift.

## When something drifts

Use `FAILURE-RECOVERY.md`:

```text
STOP → DIAGNOSE → ROLLBACK → NOTE
```

Do not fix forward until you know what broke.

## Where to read more

- `README.md` — what LivingFramework is and how to start
- `ADOPTION_LEVELS.md` — choose the lightest structure that protects the work
- `SETUP-GUIDE.md` — using the files with ChatGPT, Claude, Gemini and Grok
