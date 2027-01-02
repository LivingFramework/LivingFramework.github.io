# LivingFramework — Governance Templates for Any AI

**Four plain-Markdown files that keep long-running human-AI work accurate, honest, and recoverable across any AI tool — built from empirical LC-OS research.**

> 🌐 **[Full documentation and readiness assessment → livingframework.github.io](https://livingframework.github.io/)**

Use native AI features for convenience. Use LC-OS artefacts for authority.

The problem is no longer simply *"the AI has no memory."* The current problem is: **the AI may have many context sources, but not all of them are authoritative.** Native AI memory is convenient, but it is not automatically authoritative — and agentic workflows need clearer boundaries, not fewer.

---

## The 4 Core Files

Start here. Most projects never need more than these four files.

| File | Role |
|---|---|
| [RUNNING-DOCUMENT.md](RUNNING-DOCUMENT.md) | Authoritative project state: goals, decisions, active rules, files in play, and next action |
| [CANONICAL-NUMBERS.md](CANONICAL-NUMBERS.md) | Single source of truth for budgets, dates, rates, targets, and calculations |
| [TRUTH-PROTOCOL.md](TRUTH-PROTOCOL.md) | Anti-sycophancy, evidence labelling, confidence levels, and verification rules |
| [FAILURE-RECOVERY.md](FAILURE-RECOVERY.md) | Visible repair protocol (`STOP → DIAGNOSE → ROLLBACK → NOTE`) and explicit approval rule |

The other four templates are in [optional/](optional/). Looking for the versions from before the January 2027 update? They are kept unchanged in [legacy/pre-2027/](legacy/pre-2027/).

---

## Quick Start

### Path A — Using an AI chat or workspace (human)

1. Read [SETUP-GUIDE.md](SETUP-GUIDE.md) for ChatGPT, Claude, Gemini, Grok, or any other AI.
2. Copy the 4 core files into your project — or generate a pre-filled folder with `node scripts/init-project.js` (see [scripts/README.md](scripts/README.md)).
3. Give your AI access to the files and point your short standing instructions at `RUNNING-DOCUMENT.md`.

### Path B — Using an AI coding agent or Agent Skill

**Install the standalone Agent Skill** from [skills/livingframework/SKILL.md](skills/livingframework/SKILL.md) (it bundles the 4 core templates and project `AGENTS.md` template in `references/`). Copy the `skills/livingframework/` folder into your tool's skills folder:

- **Codex and Gemini CLI:** `.agents/skills/livingframework/` (Gemini CLI also reads `.gemini/skills/livingframework/`).
- **Grok Build:** `.agents/skills/livingframework/` (Agents Window) or `.grok/skills/livingframework/` (terminal).
- **Claude Code:** `.claude/skills/livingframework/` in your project, or `~/.claude/skills/livingframework/` for all projects.
- **Claude:** upload the `skills/livingframework/` folder as a ZIP from your skills list.

**Add `AGENTS.md` to your project:** copy [templates/AGENTS.template.md](templates/AGENTS.template.md) to your project root as `AGENTS.md`. It points your agent to the governance files without replacing them. If you use Claude Code and already have a `CLAUDE.md`, add this line to it:

```text
@AGENTS.md
```

---

## Adoption Levels

Do **not** adopt everything at once. Use [optional/ADOPTION_LEVELS.md](optional/ADOPTION_LEVELS.md) to pick the lightest level that protects your work:

- **Level 0 — Native AI Only:** one-off drafts, brainstorming, low-risk exploration. No template needed.
- **Level 1 — Light Governance:** `RUNNING-DOCUMENT.md` (plus optional session-start check) for multi-session continuity.
- **Level 2 — Governed Work:** add `CANONICAL-NUMBERS.md`, `FAILURE-RECOVERY.md` and `optional/SESSION-START-PROTOCOL.md` where wrong figures or drift cost time.
- **Level 3 — Partnership Governance:** add `TRUTH-PROTOCOL.md` and `PARTNERSHIP-AGREEMENT.md` for serious critique and decision support.
- **Level 4 — Agent / Agentic Workflow Governance:** add `FOLDER-STRUCTURE.md`, `AGENTS.md`, and `Agent_Session_Updates.md` when agents edit files or run background work.

---

## Optional Templates (Level 2–4 & Agents)

Four advanced templates live in [optional/](optional/README.md) so the main folder stays lean:

- [optional/ADOPTION_LEVELS.md](optional/ADOPTION_LEVELS.md) — decision guide across Levels 0–4
- [optional/SESSION-START-PROTOCOL.md](optional/SESSION-START-PROTOCOL.md) — light and full context-check prompts and session-end handoff
- [optional/PARTNERSHIP-AGREEMENT.md](optional/PARTNERSHIP-AGREEMENT.md) — operating agreement for deep thinking partnerships
- [optional/FOLDER-STRUCTURE.md](optional/FOLDER-STRUCTURE.md) — `00-governance/` through `04-archive/` layout and `Agent_Session_Updates.md`

---

## Worked Examples

See filled-in examples (showing the full template set with real rules, canonical numbers, and documented failure episodes) in [examples/](examples/README.md):

- [Policy Servicing — Rowan Hale](examples/insurance-policy-servicing/) (UK health insurance operations; human-approved drafts)
- [Freelance Consultant — Maya Chen](examples/freelance-consultant/) (multi-client strategy work and context separation)
- [PhD Researcher — Dr. Zara Ali](examples/phd-researcher/) (academic monograph, citation rules, and evidence levels)

---

## The Research Behind This

These templates are the AI/agent implementation layer of the **[LC-OS research corpus](https://github.com/LivingFramework/LC-OS)** (eight published papers, Mahdi Ledger, empirical foundations) and the **[LC-OS Project toolkit](https://github.com/LivingFramework/LC-OS-Project)** (practitioner field manual). The research found that long-horizon human-AI collaboration fails through context drift, numeric drift, file divergence, boundary violations, trust fractures, and weak repair — LC-OS governance makes authority and repair explicit.

| | Resource | What it contains |
|---|---|---|
| 🌐 | [**Website**](https://livingframework.github.io/) | Full documentation, AI readiness assessment, quick-start guide |
| 📚 | [**LC-OS Research**](https://github.com/LivingFramework/LC-OS) | Eight published papers, Mahdi Ledger, empirical foundations |
| 🛠️ | [**LC-OS Project**](https://github.com/LivingFramework/LC-OS-Project) | Practitioner toolkit — templates, worked examples, field manual |
| ⚙️ | [**AI/Agent Templates**](https://github.com/LivingFramework/LivingFramework.github.io) | Governance templates for any AI or agent (this repo) |

---

*Use the lightest structure that protects the work.*

Released under the [MIT License](LICENSE). Use freely; attribution appreciated.

<sub>Adapted for Claude Cowork in January 2026 from earlier LC-OS work in 2025, now updated to be AI-agnostic. The versions from before the January 2027 update are kept unchanged in [legacy/pre-2027/](legacy/pre-2027/).</sub>
