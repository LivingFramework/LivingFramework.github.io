# Folder Structure — Lindenmoor Health Servicing

> **Made-up example data.** Lindenmoor Health, the people, member codes, premiums, excesses, service targets and events in this example are fictional. Nothing here describes a real insurer, person or policy.

> How to organise AI/agent project files so an AI agent can navigate without guessing.

The team keeps drafts as files, so it uses this structure. No agent edits files between sessions.

---

## The Team's Folder Structure

```text
📁 AI-Project/
│
├── 📁 00-governance/
│   ├── RUNNING-DOCUMENT.md
│   ├── CANONICAL-NUMBERS.md
│   ├── PARTNERSHIP-AGREEMENT.md
│   ├── TRUTH-PROTOCOL.md
│   ├── SESSION-START-PROTOCOL.md
│   └── FAILURE-RECOVERY.md
│
├── 📁 01-inputs/                   ← Read-only. The AI reads, does not overwrite.
│   ├── schedules/
│   │   ├── Lindenmoor-Schedule-2026-04-01.md
│   │   └── Lindenmoor-Schedule-2025-04-01.md   ← Deprecated; kept for reference
│   ├── correspondence/             ← Member letters and queries, by member code
│   └── complaints/                 ← Complaint files, by complaint code
│
├── 📁 02-working/
│   ├── member-letters/
│   ├── renewals/
│   │   └── Renewal-M-3115-Reply-v2-DRAFT.md
│   ├── complaints/
│   └── scratch/
│
├── 📁 03-outputs/
│   ├── drafts/                     ← Waiting for approval
│   └── final/                      ← Approved by a person
│
└── 📁 04-archive/
    └── SUPERSEDED-2026-11-18-Renewal-M-3115-Reply-v1-DRAFT.md
```

---

## Inputs Folder

`01-inputs/` holds member correspondence, complaint files and schedules. The AI may read these, but should not overwrite them.

---

## Outputs Folder

- `drafts/` for work waiting for approval
- `final/` for outputs a person has approved

When a file moves to final, update `RUNNING-DOCUMENT.md` Files In Play.

---

## Archive Folder

Do not silently delete old versions of important files. The v1 renewal draft that quoted £200 was archived, not deleted, so the repair could be checked against it.

---

## File Naming Conventions

```text
[Workstream]-[Member or complaint code]-[Description]-v[N]-[Status].md
```

Status labels: `DRAFT`, `REVIEW`, `FINAL`, `DEPRECATED`.

---

## Single Canonical Version Rule

For every important domain, there should be exactly one active authoritative source. When the renewal reply was repaired, v1 was moved to archive and Files In Play was updated.

---

## Agent / Background Task Log

No agent or scheduled tasks work between sessions, so `Agent_Session_Updates.md` is not used. Add it only if background work starts.

---

## The Goal

The goal is a structure the AI can navigate without guessing, and a human can audit without panic.
