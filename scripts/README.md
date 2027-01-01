# AI/Agent Governance Setup Script

> Generates a pre-filled `00-governance/` folder with either the 4 core starter templates or the full set (4 core + 4 optional + `AGENTS.md`) in under a minute.

---

## What It Does

Asks you five questions. Creates a governance folder with:

- **Starter mode (default):** the 4 core templates (`RUNNING-DOCUMENT.md`, `CANONICAL-NUMBERS.md`, `TRUTH-PROTOCOL.md`, `FAILURE-RECOVERY.md`) pre-filled with your name, role, project, and date
- **Full mode:** the 4 core templates + the 4 optional templates from `optional/` + `AGENTS.md` at the project root
- Full folder structure: `00-governance/`, `01-inputs/`, `02-working/`, `03-outputs/`, `04-archive/`
- A `README.md` with your session start prompt ready to use

---

## Requirements

**Node.js 14 or higher.** No other dependencies.

Check if you have it:
```
node --version
```

If you see `v14.x.x` or higher, you're ready. If not, download at [nodejs.org](https://nodejs.org) — install the LTS version.

---

## How to Run

**Step 1 — Open a terminal in this folder**

On Windows: right-click the `LivingFramework.github.io` folder → "Open in Terminal"  
On Mac: open Terminal, then `cd` to the folder

**Step 2 — Run the script**

```
node scripts/init-project.js
```

**Step 3 — Answer five questions**

```
1. Your name                           : Rishi Sood
2. What you do (one sentence)          : Independent researcher working on governance frameworks
3. Main project you'll work on with the AI: LC-OS Research
4. What does success look like?        : Three papers published by December 2027
5. Setup mode — 1 Starter (4 core files) or 2 Full (4 core + 4 optional + AGENTS.md) [1]: 1
```

The folder is created in the directory you ran the script from (for example `./lc-os-research/`).

That's it. Your governance folder is ready.

---

## What Gets Created

**Starter mode (option 1, default):**

```
lc-os-research/
│
├── 00-governance/
│   ├── RUNNING-DOCUMENT.md       ← Authoritative project state (personalised)
│   ├── CANONICAL-NUMBERS.md      ← Single source for all numbers (personalised)
│   ├── TRUTH-PROTOCOL.md         ← Anti-sycophancy and evidence rules
│   └── FAILURE-RECOVERY.md       ← What to do when things break
│
├── 01-inputs/                    ← Source material
├── 02-working/lc-os-research/    ← Active work
├── 03-outputs/drafts/
├── 03-outputs/final/
├── 04-archive/
└── README.md                     ← Your session start prompt
```

**Full mode (option 2)** also adds `SESSION-START-PROTOCOL.md`, `PARTNERSHIP-AGREEMENT.md`, `ADOPTION_LEVELS.md`, and `FOLDER-STRUCTURE.md` inside `00-governance/`, plus `AGENTS.md` at the project root.

---

## After Running the Script

**Finish filling in RUNNING-DOCUMENT.md:**

The script pre-fills your name, role, project, and date. You still need to add:
- **Active Projects** — specifics of what you're working on
- **Rules** — any rules the AI must follow (add as you discover what needs protecting)
- **Next Session** — where to start the first time

**Add numbers to CANONICAL-NUMBERS.md:**

Any budgets, targets, word counts, deadlines — add them here with today's date. The AI references this file instead of guessing.

**Start your first session:**

Give your AI access to the `00-governance/` files (project files, upload, or shared folder: see [SETUP-GUIDE.md](../SETUP-GUIDE.md)). Then use this prompt:

```
Use the current RUNNING-DOCUMENT.md as the authoritative project state.
Before we begin, confirm:
1. current goal
2. active rules
3. next action
4. any context that seems stale or unclear
```

---

## Troubleshooting

**"node is not recognized"**  
Node.js is not installed or not on your PATH. Download from [nodejs.org](https://nodejs.org), install the LTS version, then restart your terminal.

**"Folder already exists"**  
A folder with the same name already exists in the output location. Rename or delete it, then run the script again. The script will never overwrite an existing folder.

**Script exits without creating files**  
Name is required — the script stops if you leave question 1 blank. Run it again and enter your name.

---

## Reference

Full documentation and filled-in examples: [examples/](../examples/)  
Manual setup without the script: [SETUP-GUIDE.md](../SETUP-GUIDE.md)
