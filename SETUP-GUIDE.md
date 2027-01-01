# Setup Guide

> How to use the LivingFramework core files with any AI: ChatGPT, Claude, Gemini, Grok, or another.

The AI's own features (projects, uploaded files, memory, folders) help it reach your context. They do not decide which context is current and authoritative. Your LivingFramework files do that.

---

## 1. Start with the lightest level that protects the work

Use `optional/ADOPTION_LEVELS.md` to choose:

| Level | Name | Files |
|---|---|---|
| Level 0 | Native AI Only | none; the AI's built-in features only |
| Level 1 | Light Governance | `RUNNING-DOCUMENT.md` (+ optional `optional/SESSION-START-PROTOCOL.md`) |
| Level 2 | Governed Work | Level 1 + `CANONICAL-NUMBERS.md` + `FAILURE-RECOVERY.md` + `optional/SESSION-START-PROTOCOL.md` |
| Level 3 | Partnership Governance | Level 2 + `optional/PARTNERSHIP-AGREEMENT.md` + `TRUTH-PROTOCOL.md` |
| Level 4 | Agent / Agentic Workflow Governance | Level 3 + `optional/FOLDER-STRUCTURE.md` + `Agent_Session_Updates.md` if background work runs |

Use the lightest structure that protects the work. If governance feels like bureaucracy, simplify it.

---

## 2. Give the AI access to the current files

The AI does not always need the Running Document pasted into the chat. It needs access to the current authoritative project state, whether through a project file, uploaded document, shared folder, or pasted context.

If the AI cannot access the file, paste or attach it.

---

## 3. Standing instructions: point, don't copy

If your AI lets you save standing instructions (for a project, a custom assistant, or your whole account), keep them short and point them at the files:

```text
Use the current RUNNING-DOCUMENT.md as the authoritative project state.
If your memory, project context, or prior chat conflicts with these files, treat these files as authoritative.
Get explicit approval before sending, deleting, publishing, or spending anything.
```

If you are at Level 3, you can add the activation line from `optional/PARTNERSHIP-AGREEMENT.md`:

> "We operate under PARTNERSHIP-AGREEMENT.md. Core principle: truth over ego. Use current authoritative project files, challenge weak reasoning, and label uncertainty clearly."

Do not paste the whole of every file into standing instructions. Copies drift apart, and then there is no single canonical version.

---

## 4. Native memory is useful, not authoritative

Every platform below can remember things from earlier chats. That is convenient, and it can go stale.

- **Rule:** If native memory or project context conflicts with this Running Document, this Running Document wins until updated.
- **Memory is not authority.** If memory conflicts with the current Running Document or canonical source, the explicit source wins.

Record what the AI may be relying on in the **Native AI / Agent Context** table of `RUNNING-DOCUMENT.md`.

---

## 5. Start important sessions with a context check

Before important work, use the Minimum Viable Start from `optional/SESSION-START-PROTOCOL.md`:

```text
Use the current RUNNING-DOCUMENT.md as the authoritative project state.
Before we begin, confirm:
1. current goal
2. active rules
3. next action
4. any context that seems stale or unclear
```

---

## 6. Agent or file modes (Level 4)

If an agent can read, edit, or create files, use `optional/FOLDER-STRUCTURE.md`:

- Put the governance files in `00-governance/`.
- Keep source material in `01-inputs/`. The AI may read these, but should not overwrite them.
- Archive rather than delete old versions.
- If an agent or scheduled tasks can work between live sessions, keep `Agent_Session_Updates.md` and reconcile it at the start of the next live session.

Keep one standing rule: the AI must get your explicit approval before it sends, deletes, publishes, or spends anything.

---

## Platform notes

Platform features and menus change often. These notes were checked against official help pages on 1 January 2027. If a menu looks different, look for the same feature under its name.

### ChatGPT

- **Projects:** a project keeps related chats, files, and instructions together. Add the core files for your level as project files, and put the short standing instructions from section 3 in the project's **Instructions** (project settings). Project instructions apply only within that project and override your global custom instructions.
- **Custom instructions:** account-wide, under Settings > Personalization. Use them only for rules that apply to all your work.
- **Memory:** ChatGPT can remember details from your chats. Projects can use default memory or project-only memory. Either way, section 4 applies.
- **Files on your computer:** in the desktop app, ChatGPT can use local files if you open the folder and grant access. Uploading a file gives ChatGPT a copy. ChatGPT agent mode is no longer available; multi-step work now runs through Work.

### Claude

- **Projects and project knowledge:** upload the core files to the project's knowledge base, and add the short standing instructions with **Set project instructions**. Context is not shared across chats within a project unless it is added to the project knowledge base, so keep the current files there.
- **Memory:** each project has its own memory, used alongside your memory from chats outside projects. Section 4 applies.
- **Cowork:** Cowork projects have their own instructions, files, and memory, and can use a local folder on your computer as context. This is a Level 4 setup, so use `optional/FOLDER-STRUCTURE.md`.
- **Claude Code:** reads a `CLAUDE.md` file (or `AGENTS.md`) at the start of every session in that folder. Keep `CLAUDE.md` short and point it at `00-governance/` rather than copying the rules into it. If the project has a `CLAUDE.md`, add `@AGENTS.md` to it, because Claude Code does not read `AGENTS.md` when `CLAUDE.md` exists.

### Gemini

- **Gems and skills:** a Gem holds instructions and files under "Knowledge". Starting in November 2026, Gems are moving to **skills** on personal Google accounts (work and school accounts follow in 2027). Google says Gems are recreated as skills automatically. A skill can hold files, but some file types supported in Gems are not supported in skills.
- **Instructions for Gemini:** apply to every chat, so keep them general.
- **Memory:** Gemini can remember details you ask it to keep and can use past chats when Memory is on. Availability depends on plan, account, and country. Section 4 applies.
- **Gemini Notebook (formerly NotebookLM):** a notebook is a collection of sources for a specific project, and each notebook is independent. It suits source-based work; it does not replace the Running Document as the authoritative state.

### Grok

- **Projects:** Grok on grok.com has Projects, which hold project files and project instructions. Grok's official notes describe a project config tab for instructions. Put the core files for your level in the project and the short standing instructions from section 3 in the project instructions.
- **Files in chat:** you can upload files directly in any chat.
- **Custom instructions and memory:** Grok has custom instructions and a memory summary you can correct. Section 4 applies.
- **Grok Build:** a coding tool whose agent can edit files. It reads an `AGENTS.md` file in the project folder. This is Level 4 work, so use `optional/FOLDER-STRUCTURE.md` and keep `AGENTS.md` as a short pointer to `00-governance/`.

---

## Remember

The goal is not a perfect setup. The goal is that the AI can find the current authoritative state without guessing, and you can check it without panic.
