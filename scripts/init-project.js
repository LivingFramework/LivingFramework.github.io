#!/usr/bin/env node
/**
 * AI/Agent Governance Setup
 *
 * Generates a pre-filled 00-governance/ folder with either the 4 core
 * starter templates or the full set (4 core + 4 optional + AGENTS.md).
 *
 * Run from the LivingFramework.github.io repo root:
 *
 *   node scripts/init-project.js
 *
 * No dependencies — uses only Node.js built-in modules.
 * Requires Node.js 14+. Download at https://nodejs.org
 */

const fs   = require('fs');
const path = require('path');
const rl   = require('readline').createInterface({
  input:  process.stdin,
  output: process.stdout,
});

function ask(q) {
  return new Promise(resolve => rl.question(q, a => resolve(a.trim())));
}
function today() {
  return new Date().toISOString().split('T')[0];
}
function slugify(s) {
  return s.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '').replace(/-+/g, '-') || 'my-project';
}
function ensureDir(p) {
  if (!fs.existsSync(p)) fs.mkdirSync(p, { recursive: true });
}
function copyFilled(src, dest, vars) {
  let text = fs.readFileSync(src, 'utf8');
  for (const [k, v] of Object.entries(vars)) text = text.split(k).join(v);
  fs.writeFileSync(dest, text, 'utf8');
}
function write(dest, text) {
  fs.writeFileSync(dest, text, 'utf8');
}

async function main() {
  console.log('');
  console.log('╔══════════════════════════════════════════╗');
  console.log('║      AI/Agent Governance Setup           ║');
  console.log('╚══════════════════════════════════════════╝');
  console.log('');
  console.log('Generates your 00-governance/ folder with either the');
  console.log('4 core starter files or the full set (4 core + 4 optional + AGENTS.md).');
  console.log('');

  // ── Questions ─────────────────────────────────────────────────────────────
  const name = await ask('1. Your name                           : ');
  if (!name) {
    console.log('\nName is required. Run the script again.');
    rl.close();
    return;
  }

  const role    = await ask('2. What you do (one sentence)          : ');
  const project = await ask('3. Main project you\'ll work on with the AI: ');
  const goal    = await ask('4. What does success look like?       : ');
  const modeAns = await ask('5. Setup mode — 1 Starter (4 core files) or 2 Full (4 core + 4 optional + AGENTS.md) [1]: ');

  rl.close();

  const isFull = modeAns === '2';

  // ── Paths ──────────────────────────────────────────────────────────────────
  const date     = today();
  const repoRoot = path.resolve(__dirname, '..');
  const slug     = slugify(project || 'my-project');

  // Create the project in the current directory (works with any AI)
  const baseDir = path.join(process.cwd(), slug);

  if (fs.existsSync(baseDir)) {
    console.log('\n⚠  Folder "' + slug + '" already exists at ' + baseDir);
    console.log('   Rename or delete it, then run the script again.\n');
    return;
  }

  // ── Substitution map ──────────────────────────────────────────────────────
  const vars = {
    '[Your name]':                                          name,
    '[DATE]':                                               date,
    '[DATE — suggest quarterly]':                           date,
    '[Professional background — what you do, what you know]': role || '[Add your background]',
    '[Your goals in plain language]':                       goal  || '[Add your goals]',
    '[Project name]':                                       project || '[Project name]',
    '[What needs doing]':                                   goal ? goal.slice(0, 60) : '[What needs doing]',
    '[NUMBER]':                                             '0',
  };

  // ── Create folder structure ────────────────────────────────────────────────
  console.log('');
  console.log('Creating (' + (isFull ? 'Full' : 'Starter') + '): ' + baseDir);
  console.log('');

  const govDir     = path.join(baseDir, '00-governance');
  const inputsDir  = path.join(baseDir, '01-inputs');
  const workingDir = path.join(baseDir, '02-working', slug);
  const scratchDir = path.join(baseDir, '02-working', 'scratch');
  const draftsDir  = path.join(baseDir, '03-outputs', 'drafts');
  const finalDir   = path.join(baseDir, '03-outputs', 'final');
  const archiveDir = path.join(baseDir, '04-archive');

  for (const d of [govDir, inputsDir, workingDir, scratchDir, draftsDir, finalDir, archiveDir]) {
    ensureDir(d);
  }

  // ── Copy and fill templates ───────────────────────────────────────────────
  const coreTemplates = [
    ['RUNNING-DOCUMENT.md',  'RUNNING-DOCUMENT.md',  true],
    ['CANONICAL-NUMBERS.md', 'CANONICAL-NUMBERS.md', true],
    ['TRUTH-PROTOCOL.md',    'TRUTH-PROTOCOL.md',    false],
    ['FAILURE-RECOVERY.md',  'FAILURE-RECOVERY.md',  false],
  ];

  const optionalTemplates = [
    ['optional/SESSION-START-PROTOCOL.md', 'SESSION-START-PROTOCOL.md', false],
    ['optional/PARTNERSHIP-AGREEMENT.md',  'PARTNERSHIP-AGREEMENT.md',  true],
    ['optional/ADOPTION_LEVELS.md',        'ADOPTION_LEVELS.md',        false],
    ['optional/FOLDER-STRUCTURE.md',       'FOLDER-STRUCTURE.md',       false],
  ];

  const descriptions = {
    'RUNNING-DOCUMENT.md':       'Authoritative project state (personalised)',
    'CANONICAL-NUMBERS.md':      'Single source for all numbers (personalised)',
    'TRUTH-PROTOCOL.md':         'Anti-sycophancy and evidence rules',
    'FAILURE-RECOVERY.md':       'What to do when things break',
    'SESSION-START-PROTOCOL.md': 'Context-check and session-end prompts',
    'PARTNERSHIP-AGREEMENT.md':  'Your operating agreement (personalised)',
    'ADOPTION_LEVELS.md':        'Decision guide across Levels 0–4',
    'FOLDER-STRUCTURE.md':       'Folder organisation guide for Level 4 work',
  };

  const selectedTemplates = isFull
    ? [...coreTemplates, ...optionalTemplates]
    : coreTemplates;

  for (const [srcRel, destFile, doFill] of selectedTemplates) {
    const src  = path.join(repoRoot, srcRel);
    const dest = path.join(govDir, destFile);
    if (doFill) {
      copyFilled(src, dest, vars);
    } else {
      fs.copyFileSync(src, dest);
    }
    console.log('  ✓  00-governance/' + destFile);
    console.log('     ' + descriptions[destFile]);
    console.log('');
  }

  if (isFull) {
    const agentsSrc  = path.join(repoRoot, 'templates', 'AGENTS.template.md');
    const agentsDest = path.join(baseDir, 'AGENTS.md');
    // Adapt the template for this generated project: governance files live in 00-governance/
    let agentsText = fs.readFileSync(agentsSrc, 'utf8');
    agentsText = agentsText
      .replace(/^Copy this file to the root of \*\*your own project\*\*[^\n]*\n/m,
        'Generated by scripts/init-project.js. Your governance files are in `00-governance/`.\n')
      .replace(/`SESSION-START-PROTOCOL\.md` \(from `optional\/SESSION-START-PROTOCOL\.md` if you use the full set\)/g,
        '`00-governance/SESSION-START-PROTOCOL.md`')
      .replace(/`optional\/FOLDER-STRUCTURE\.md`/g, '`00-governance/FOLDER-STRUCTURE.md`');
    fs.writeFileSync(agentsDest, agentsText);
    console.log('  ✓  AGENTS.md');
    console.log('     Agent instructions pointing to 00-governance/');
    console.log('');
  }

  // ── Add placeholder files so folders appear non-empty ────────────────────
  write(path.join(inputsDir,  '.gitkeep'), '');
  write(path.join(scratchDir, '.gitkeep'), '');
  write(path.join(draftsDir,  '.gitkeep'), '');
  write(path.join(finalDir,   '.gitkeep'), '');
  write(path.join(archiveDir, '.gitkeep'), '');
  console.log('  ✓  01-inputs/');
  console.log('  ✓  02-working/' + slug + '/');
  console.log('  ✓  03-outputs/drafts/  03-outputs/final/');
  console.log('  ✓  04-archive/');
  console.log('');

  // ── Generate README ───────────────────────────────────────────────────────
  write(path.join(baseDir, 'README.md'), makeReadme(name, project, goal, date, slug, isFull));
  console.log('  ✓  README.md');

  // ── Final instructions ────────────────────────────────────────────────────
  const relPath = path.relative(process.cwd(), baseDir);
  console.log('');
  console.log('──────────────────────────────────────────────────────');
  console.log('Done. Your ' + (isFull ? 'full' : 'starter') + ' governance folder is ready.');
  console.log('');
  console.log('NEXT STEPS:');
  console.log('');
  console.log('  1. Open ' + relPath + '/00-governance/RUNNING-DOCUMENT.md');
  console.log('     Fill in the sections still marked with [...]');
  console.log('     Especially: Rules, Active Projects, and Canonical Numbers.');
  console.log('');
  console.log('  2. Give your AI access to the 00-governance/ files');
  console.log('     (project files, upload, or shared folder: see SETUP-GUIDE.md).');
  console.log('');
  console.log('  3. Start your first AI session with this prompt:');
  console.log('');
  if (isFull) {
    console.log('     "Use the current RUNNING-DOCUMENT.md as the authoritative');
    console.log('      project state and follow PARTNERSHIP-AGREEMENT.md.');
    console.log('      Confirm current goal, active rules, next action, and any');
    console.log('      context that seems stale or unclear."');
  } else {
    console.log('     "Use the current RUNNING-DOCUMENT.md as the authoritative');
    console.log('      project state. Before we begin, confirm current goal,');
    console.log('      active rules, next action, and any context that seems');
    console.log('      stale or unclear."');
  }
  console.log('');
  console.log('  4. When something goes wrong: Stop → Diagnose → Rollback → Note');
  console.log('     See 00-governance/FAILURE-RECOVERY.md');
  console.log('──────────────────────────────────────────────────────');
  console.log('');
}

function makeReadme(name, project, goal, date, slug, isFull) {
  const projectTitle = project || 'My AI Project';
  const ownerLine    = name ? '**Owner:** ' + name + '  \n' : '';
  const goalBlock    = goal ? '\n> ' + goal + '\n' : '';

  const coreRows = [
    '| `00-governance/RUNNING-DOCUMENT.md` | Authoritative project state — read at every session start |',
    '| `00-governance/CANONICAL-NUMBERS.md` | Single source for every number that matters — the AI never guesses |',
    '| `00-governance/TRUTH-PROTOCOL.md` | Rules that prevent the AI from telling you what you want to hear |',
    '| `00-governance/FAILURE-RECOVERY.md` | What to do when things break (Stop → Diagnose → Rollback → Note) |',
  ];

  const fullRows = [
    '| `00-governance/SESSION-START-PROTOCOL.md` | Light and full context-check prompts plus session-end handoff |',
    '| `00-governance/PARTNERSHIP-AGREEMENT.md` | How this human-AI collaboration works |',
    '| `00-governance/ADOPTION_LEVELS.md` | Decision guide across Levels 0–4 |',
    '| `00-governance/FOLDER-STRUCTURE.md` | How this folder is organised for Level 4 agent work |',
    '| `AGENTS.md` | Agent instructions pointing to `00-governance/` |',
  ];

  const tableRows = isFull ? [...coreRows, ...fullRows] : coreRows;
  const agentsTreeLine = isFull ? ['├── AGENTS.md           ← Agent instructions pointing to 00-governance/'] : [];

  return [
    '# ' + projectTitle,
    '',
    ownerLine + '**Created:** ' + date + '  ',
    '**Framework:** LivingFramework AI/Agent Governance Templates (' + (isFull ? 'Full' : 'Starter') + ')',
    goalBlock,
    '---',
    '',
    '## Start Every Session',
    '',
    'Use this prompt before important work:',
    '',
    '```',
    'Use the current RUNNING-DOCUMENT.md as the authoritative project state.',
    'Before we begin, confirm:',
    '1. current goal',
    '2. active rules',
    '3. next action',
    '4. any context that seems stale or unclear',
    '```',
    '',
    '---',
    '',
    '## Your Governance Files',
    '',
    '| File | Purpose |',
    '|------|---------|',
    ...tableRows,
    '',
    '---',
    '',
    '## Your Folder Structure',
    '',
    '```',
    slug + '/',
    ...agentsTreeLine,
    '├── 00-governance/      ← Authoritative governance files',
    '├── 01-inputs/          ← Source material (read-only for the AI)',
    '├── 02-working/         ← Active work in progress',
    '├── 03-outputs/         ← Finished work (drafts/ and final/)',
    '└── 04-archive/         ← Deprecated files — never delete, archive here',
    '```',
    '',
    '---',
    '',
    '## What to Fill In Next',
    '',
    'Open `00-governance/RUNNING-DOCUMENT.md` and complete:',
    '',
    '- **Active Projects** — what you\'re actually working on right now',
    '- **Rules** — any rules the AI must follow (add these as you discover what needs protecting)',
    '- **Next Session** — where to resume',
    '',
    'Open `00-governance/CANONICAL-NUMBERS.md` and add any numbers that matter to your work.',
    '',
    '---',
    '',
    '## When Things Break',
    '',
    '**Stop → Diagnose → Rollback → Note**',
    '',
    'See `00-governance/FAILURE-RECOVERY.md` for the full repair sequence and failure taxonomy.',
    '',
    '---',
    '',
    '*Generated by AI/Agent Governance Setup · [livingframework.github.io](https://livingframework.github.io/)*',
    '',
  ].join('\n');
}

main().catch(err => {
  console.error('\nError:', err.message);
  process.exit(1);
});
