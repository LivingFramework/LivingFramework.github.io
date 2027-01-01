# Governance Templates for AI and Agents

> Practical governance templates for long-horizon work with an AI, AI projects, agent-style file workflows, and other serious AI collaboration setups.

> 🌐 **[Full documentation and assessment tool → livingframework.github.io](https://livingframework.github.io/)**

AI tools have changed quickly. The AI is no longer just a blank chat window for many users. Depending on the interface and plan, people may work with project files, memory, connectors, scheduled work, desktop workflows, and agentic file editing.

That changes the job of these templates.

They are no longer only a workaround for missing memory. They are a governance layer: explicit source-of-truth files, truth rules, repair procedures, and folder boundaries that keep serious AI collaboration reliable as the tools become more capable.

---

## Start Here

| If you are... | Start with |
|---|---|
| New to these templates | [ADOPTION_LEVELS.md](ADOPTION_LEVELS.md) |
| Wondering what changed with modern AI | [legacy/2025/MODERN_CLAUDE_NOTE.md](legacy/2025/MODERN_CLAUDE_NOTE.md) |
| Deciding which templates still matter | [Template Status](#template-status) |
| Reviewing the modernization logic | [legacy/2025/2026_RELEVANCE_AUDIT.md](legacy/2025/2026_RELEVANCE_AUDIT.md) |
| Ready to begin a real project | [RUNNING-DOCUMENT.md](RUNNING-DOCUMENT.md) |

---

## The Modern Position

Use native AI features for convenience.

Use LC-OS artefacts for authority.

AI project files, memory, connectors, and agent-style tools can help the AI access context. But access is not the same as governance. Serious work still needs explicit answers to:

- Which file is authoritative?
- Which numbers are approved?
- Which decisions are active or superseded?
- What should the AI challenge rather than accept?
- What happens when something goes wrong?
- How do automated or background actions get reconciled with live sessions?

These templates answer those questions.

Native AI memory is convenient, but it is not automatically authoritative.

The question is not: “Should I use LC-OS?”

The better question is: “How much governance does this work need?”

Use the adoption levels in [ADOPTION_LEVELS.md](ADOPTION_LEVELS.md) to decide.

---

## What This Is

A modular template set. Do **not** assume you need all of it.

| Document | Current role |
|---|---|
| [RUNNING-DOCUMENT.md](RUNNING-DOCUMENT.md) | Core continuity and project-state document |
| [CANONICAL-NUMBERS.md](CANONICAL-NUMBERS.md) | Source of truth for numbers, dates, targets, calculations |
| [SESSION-START-PROTOCOL.md](SESSION-START-PROTOCOL.md) | How to confirm the AI is using the right context |
| [FAILURE-RECOVERY.md](FAILURE-RECOVERY.md) | Repair protocol for drift, file errors, stale context, bad reasoning |
| [PARTNERSHIP-AGREEMENT.md](PARTNERSHIP-AGREEMENT.md) | Operating agreement for serious human-AI partnership |
| [TRUTH-PROTOCOL.md](TRUTH-PROTOCOL.md) | Anti-sycophancy and honest critique rules |
| [FOLDER-STRUCTURE.md](FOLDER-STRUCTURE.md) | Advanced structure for agentic file work and multi-file projects |

> **Looking for the original 2025 templates?** They are kept unchanged in [legacy/2025/](legacy/2025/).

## Template Status

| Template | Current status | Recommendation |
|---|---|---|
| `RUNNING-DOCUMENT.md` | **Core** | Use for any multi-session project, but store it as an authoritative project file rather than assuming it must always be pasted. |
| `CANONICAL-NUMBERS.md` | **Core** | Use whenever numbers, dates, budgets, targets, or calculations matter. Still highly relevant. |
| `SESSION-START-PROTOCOL.md` | **Core / Conditional** | Use a light version for normal work; use the full sequence for important or stale projects. |
| `FAILURE-RECOVERY.md` | **Core for serious work** | Use when mistakes, drift, or file errors would matter. Keep it light for everyday use. |
| `PARTNERSHIP-AGREEMENT.md` | **Conditional** | Use when the AI is acting as a thinking partner, critic, planner, or collaborator rather than a simple assistant. |
| `TRUTH-PROTOCOL.md` | **Conditional but important** | Use when honest disagreement, critique, or decision quality matters. Still relevant across models. |
| `FOLDER-STRUCTURE.md` | **Advanced / Agent-specific** | Use when an AI or agent edits files, manages folders, or works across multiple artefacts. Simplify for basic projects. |

---

## Quick Start

**Do not adopt all templates at once.** Choose the level your work needs.

### Level 0 — Native AI Only

Use the AI normally. No template needed.

Best for: one-off drafts, brainstorming, casual questions, low-risk exploration.

### Level 1 — Light Governance

Use:

1. `RUNNING-DOCUMENT.md`
2. optionally `SESSION-START-PROTOCOL.md`

Best for: multi-session work where continuity matters.

### Level 2 — Governed Work

Add:

1. `CANONICAL-NUMBERS.md`
2. `FAILURE-RECOVERY.md`

Best for: research, strategy, planning, finance, operations, client work, or anything where wrong context costs time.

### Level 3 — Partnership Governance

Add:

1. `PARTNERSHIP-AGREEMENT.md`
2. `TRUTH-PROTOCOL.md`

Best for: serious thinking partnership, critique, emotional/trust-sensitive work, or high-quality decision support.

### Level 4 — Agent / Agentic Workflow Governance

Add:

1. `FOLDER-STRUCTURE.md`
2. task/update logs if scheduled or autonomous work is running
3. archive/versioning conventions

Best for: agent file editing, desktop file editing, scheduled tasks, autonomous workflows, or multi-file operations.

---

## The Core Problem

Modern AI can often access more context than earlier AI tools. But it can still work from stale files, infer outdated decisions, over-trust memory, use the wrong version, or agree too readily when challenged.

The problem is no longer simply:

> The AI has no memory.

The current problem is:

> The AI may have many context sources, but not all of them are authoritative.

LC-OS governance makes authority explicit.

---

## The Templates

### RUNNING-DOCUMENT.md — Project State

The Running Document is the current project state: what matters, what has been decided, what rules apply, what is open, and what to resume next.

The AI may access it through project files, an agent folder, a shared document, an upload, or pasted context. The key is not the delivery method. The key is that this file remains current and authoritative.

[→ View template](RUNNING-DOCUMENT.md)

---

### CANONICAL-NUMBERS.md — Numeric Truth

Numbers drift when they are scattered across chats, documents, and memory. This file keeps budgets, dates, targets, rates, and calculated values in one place.

[→ View template](CANONICAL-NUMBERS.md)

---

### SESSION-START-PROTOCOL.md — Context Check

Session start is no longer always “paste everything again.” It is a context check: confirm the AI is using the right project state, files, instructions, and numbers before important work begins.

[→ View template](SESSION-START-PROTOCOL.md)

---

### FAILURE-RECOVERY.md — Repair Protocol

When the AI works from stale context, changes the wrong file, uses the wrong number, or drifts into agreeable nonsense, stop and repair visibly.

[→ View template](FAILURE-RECOVERY.md)

---

### PARTNERSHIP-AGREEMENT.md — Operating Agreement

Use this when the AI is more than a task assistant: strategist, critic, builder, planner, or thinking partner.

[→ View template](PARTNERSHIP-AGREEMENT.md)

---

### TRUTH-PROTOCOL.md — Anti-Sycophancy Rules

Use this when you need the AI to challenge weak ideas, hold position when evidence supports it, and distinguish earned validation from reflexive agreement.

[→ View template](TRUTH-PROTOCOL.md)

---

### FOLDER-STRUCTURE.md — Agentic File Governance

Use this for agent file-editing workflows, scheduled tasks, or any setup where the AI can read, write, move, or create project files.

[→ View template](FOLDER-STRUCTURE.md)

---

## Using These Templates

- [SETUP-GUIDE.md](SETUP-GUIDE.md) — how to use the core files with ChatGPT, Claude, Gemini, Grok, or another AI.
- [AGENTS.md](AGENTS.md) — short instructions for AI agents. It points to the governance files. It does not replace them.
- [skills/livingframework/SKILL.md](skills/livingframework/SKILL.md) — a skill an AI loads when you work on important, long-running, or high-stakes work governed by LivingFramework.
- [examples/insurance-policy-servicing/](examples/insurance-policy-servicing/) — a filled-in example, alongside the [freelance consultant](examples/freelance-consultant/) and [PhD researcher](examples/phd-researcher/) examples.

**Installing the skill.** Copy the folder `skills/livingframework/` into the skills folder your tool reads:

- **Codex and Gemini CLI:** `.agents/skills/livingframework/`. Gemini CLI also reads `.gemini/skills/livingframework/`.
- **Grok Build:** `.grok/skills/livingframework/`.
- **Claude Code:** `.claude/skills/livingframework/` in the project, or `~/.claude/skills/livingframework/` for all your projects.
- **Claude:** upload the skill folder as a ZIP from your skills list.

**Claude Code and `AGENTS.md`.** If your project already has a `CLAUDE.md`, add this line to it:

```text
@AGENTS.md
```

---

## What Changed Since the Original Version?

The original repo was optimized for Claude Cowork at a moment when long-running AI work often started from cold sessions.

This version preserves the templates but updates the posture:

- Claude/Cowork is a supported environment, not the only assumption.
- Native project files and memory are useful, but not automatically authoritative.
- Full governance is advanced, not the default.
- The Running Document is a source-of-truth file, not necessarily something pasted every session.
- Agentic workflows need clearer boundaries, not fewer.

The modern version of LC-OS is risk-calibrated governance: native AI features for convenience, explicit artefacts for reliability, and repair protocols when reality drifts.

See [legacy/2025/MODERN_CLAUDE_NOTE.md](legacy/2025/MODERN_CLAUDE_NOTE.md) and [legacy/2025/2026_RELEVANCE_AUDIT.md](legacy/2025/2026_RELEVANCE_AUDIT.md).

---

## The Research Behind This

These templates are derived from the **[LC-OS research corpus](https://github.com/LivingFramework/LC-OS)** and the broader **[LC-OS Project toolkit](https://github.com/LivingFramework/LC-OS-Project)**.

The research found that long-horizon human-AI collaboration fails through drift: context drift, numeric drift, file divergence, boundary violations, trust fractures, and weak repair.

This repository is the AI/agent implementation layer of that research.

---

## The Living Framework Ecosystem

| | Resource | What it contains |
|--|----------|-----------------|
| 🌐 | [**Website**](https://livingframework.github.io/) | Full documentation, AI readiness assessment, quick-start guide |
| 📚 | [**LC-OS Research**](https://github.com/LivingFramework/LC-OS) | Eight published papers, Mahdi Ledger, empirical foundations |
| 🛠️ | [**LC-OS Project**](https://github.com/LivingFramework/LC-OS-Project) | Practitioner toolkit — templates, worked examples, field manual |
| ⚙️ | [**AI/Agent Templates**](https://github.com/LivingFramework/LivingFramework.github.io) | Governance templates for any AI or agent |

*Each resource is standalone. Together they form a complete governance stack — from theory to daily practice.*

---

## Compatibility

These templates were originally built for Claude Cowork. The core governance documents now work across AI tools.

Agent-specific guidance is labelled where it depends on agentic file work, scheduled tasks, or local folder access.

---

*Use the lightest structure that protects the work.*