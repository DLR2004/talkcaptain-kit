<!-- lint:allow vendor -->
# ChatGPT

Set up a custom GPT (or a ChatGPT Project) that writes, designs and documents in the TalkCaptain brand.

## A custom GPT (best for a team)

1. In ChatGPT, open **GPTs**, then **Create**, then the **Configure** tab.
2. **Name:** TalkCaptain kit. **Description:** Writes, designs and documents in the TalkCaptain brand.
3. **Instructions:** paste everything below the line in `instructions.md`.
4. **Knowledge:** upload the six files in `bundle/`, plus:
   - `design-system/logo/full-logo/talkcaptain-logo-color.svg` and `talkcaptain-logo-white.svg`
   - `design-system/logo/single-logo/talkcaptain-mark-color.svg`
   - `design-system/captain/captain.svg`
   - `design-system/tokens/tokens.json`
5. **Capabilities:** turn on Code Interpreter, so it can write HTML files and check text. Leave web search on only if you want it to research, and remind it that the kit wins over the web.
6. **Conversation starters:**
   - Write a LinkedIn post about calling every lead back within a minute
   - Draft a case study for Reliance General Insurance from the facts
   - Design the greeting and handover lines for a new receptionist agent
   - Review this draft against the No slop guide
7. Save it, shared with your workspace or by link.

## A ChatGPT Project (best for one person)

Create a project, open **Project settings**, paste `instructions.md` into **Instructions**, and add the same files under **Files**.

## Using it well

- Start with the job and the reader: "Write a LinkedIn post for owners of UK dental clinics about missed calls after hours."
- Paste your source material (notes, emails, call transcripts) rather than describing it.
- Ask for the brief first on anything that matters, and check its facts list.
- For copy-paste prompts, see `recipes.md`.

## What it can't do here

- **Render PDFs or PNGs in the brand font.** It can write the HTML; run `sh design-system/documents/pdf.sh` or `sh tools/still.sh` on a computer with Chrome.
- **Render video.** It can write the script and the spec; render with `video/render.mjs`.
- **Know about changes** after you uploaded the files. When the repo changes, run `node tools/bundle.mjs` and upload the bundle again.
