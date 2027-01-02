<!-- lint:allow vendor -->
# Claude

## Claude Code (best: it can run the linter, render PDFs and videos)

**In the repo:** clone it and run `claude` inside it. `CLAUDE.md` loads the rules from `AGENTS.md`, and `CONTEXT.md` routes each task.

```bash
git clone https://github.com/DLR2004/talkcaptain-kit.git
cd talkcaptain-kit && claude
```

The repo also carries five skills in `.claude/skills/`, which Claude Code loads when you open the repo: `social-opus56` (social posts), `social`, `copywriting`, `copy-editing` and `product-marketing`. Call one by name, such as `/social-opus56`, or describe the job. The kit's rules come before theirs: see `.claude/skills/KIT-RULES.md`.

**From any folder, as a skill:** clone it into your skills folder. Claude Code then loads it whenever a task is about TalkCaptain (the description in `SKILL.md` says when).

```bash
git clone https://github.com/DLR2004/talkcaptain-kit.git ~/.claude/skills/talkcaptain-kit
```

Update it with `git -C ~/.claude/skills/talkcaptain-kit pull`.

## Claude Projects and claude.ai chats

1. Create a project. Paste everything below the line in `instructions.md` into the project's instructions.
2. Add the six files in `bundle/` to the project's knowledge, plus the logo and Captain SVGs listed in `setup-chatgpt.md` step 4.
3. Start each chat with the job and the reader. Ask for the brief first on anything that matters.

## What to ask Claude Code to run

| After | Run |
|---|---|
| Any text | `node writing/lint.mjs <file>` (add `--public` for anything outside the company) |
| A document | `sh design-system/documents/pdf.sh <in.html> <out.pdf>` |
| A visual | `sh tools/still.sh <in.html> <out.png> <width> <height>` |
| A video | `node video/render.mjs <composition> --params <file.json>` (see `video/README.md`) |
| Any commit | `node tools/check.mjs` |
