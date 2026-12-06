<!-- lint:allow vendor -->
# Codex, Cursor, Copilot, Gemini and others

Most coding agents read `AGENTS.md` at the root of the repo. Open the repo in the tool, and it follows the rules there, then `CONTEXT.md` routes each task.

| Tool | Setup |
|---|---|
| **Codex (CLI or cloud)** | Open the repo. It reads `AGENTS.md`. |
| **Cursor** | Open the repo. It reads `AGENTS.md`; for chat, add `@AGENTS.md` and `@CONTEXT.md` to the first message. |
| **GitHub Copilot** | Open the repo in your editor. In chat, attach `AGENTS.md` and the area's `CONTEXT.md`. |
| **Gemini (CLI)** | Open the repo. Point it at `AGENTS.md` with a `GEMINI.md` that says "Read AGENTS.md and follow it." |
| **Gemini (Gems)** | Paste `instructions.md` into the Gem's instructions and upload the six files in `bundle/`. |
| **Any other chat assistant** | Paste `instructions.md` as its system prompt and give it the `bundle/` files. |
| **Any agent that can fetch URLs** | Give it `https://raw.githubusercontent.com/DLR2004/talkcaptain-kit/main/llms.txt`, which lists the kit's files. |

The tools in this kit need Node 18 or later and Google Chrome. Ask the agent to run `node writing/lint.mjs <file>` on any text it writes, and `node tools/check.mjs` before any commit.
