# Recipes

Prompts for the jobs we do most. Paste one, add your material, and run the check after.

| Job | Prompt | Check after |
|---|---|---|
| LinkedIn post | "Run the write workspace for a LinkedIn post. Reader: [who]. Point: [one idea]. Use only the facts file. Show me the brief first." | `node writing/lint.mjs post.md --public` |
| Article | "Run the write workspace for an article bylined to Vivek Kumar, with an AI agent as co-author labelled as such. Topic: [topic]. Reader: [who]. Use only the facts file and the sources I paste. Show me the brief first." | Lint with `--public`, then `writing/review.md` |
| Case study | "Run the write workspace for a case study of [client from the facts file], using only its listed figures." | Lint with `--public`; every figure matches the facts file |
| Sales email reply | "Draft a reply to this email [paste], in our voice, with one ask: book a free 30-minute call. A person sends it." | Lint |
| A new agent's lines | "Run the conversation workspace for a [receptionist / lead callback / support] agent for [a business, or a fictional one labelled Sample]. Show me the brief first." | Lint the instructions; walk the test plan |
| Proposal | "Run the document workspace for a proposal to [client] from these notes [paste]. No prices unless I give them. Make the PDF." | Every page of the PDF; lint the Markdown |
| Release notes | "Turn these changes [paste] into release notes with the release-notes template." | Lint |
| Demo screen | "Run the demo workspace: a [screen] for a fictional [business], built from the product UI kit, every made-up thing labelled Sample." | Screenshots at 390 and 1440 px |
| Share image | "Run the design workspace for a 1200 × 630 share image with the headline [line from the facts file]." | Look at the PNG at full size and as a thumbnail |
| Video clip | "Run the video workspace for a 20-second 9:16 clip about [one idea], no sound needed." | Frames at the start, middle and end of each scene |
| Review a draft | "Review this draft [paste] against No slop, the voice and the facts file. Fix it and list what you changed." | Lint with `--public` |
