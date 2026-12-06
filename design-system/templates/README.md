# Templates

HTML templates at fixed sizes for the things we make most: share images, LinkedIn posts, YouTube thumbnails, slides, emails, a signature and a video-call background. Each one uses the real logo, mark and Captain files by relative path, loads Satoshi from Fontshare, and takes its words from one marked block at the top of the file. Every preview in `previews/` is rendered at twice the size.

Ready-made profile pictures, banners and end cards are in [`../social/`](../social/README.md). A4 documents are in [`../documents/`](../documents/README.md). Video is in [`../../video/`](../../video/CONTEXT.md).

## The templates

| File | Size | For | Preview |
|---|---|---|---|
| `share-image.html` | 1200 × 630 | The image a link shows when it's shared (Open Graph, LinkedIn, X, WhatsApp, Slack) | `previews/share-image.png` |
| `linkedin-post.html` | 1200 × 1200; 1080 × 1350 with `#1080x1350` | An image for a LinkedIn post: square, or portrait for more room in the feed | `previews/linkedin-post-1200x1200.png`, `previews/linkedin-post-1080x1350.png` |
| `youtube-thumbnail.html` | 1280 × 720 | A YouTube thumbnail: a few big words and the Captain | `previews/youtube-thumbnail.png` |
| `slides.html` | 1920 × 1080 (16:9) | A deck: cover, section divider, content, client story, sample call, close | `previews/slides-1-cover.png` to `previews/slides-6-closing.png` |
| `email.html` | 600 wide | A one-to-one email: the logo, the letter, one ink button, the footer | `previews/email.png` |
| `email-signature.html` | about 420 wide | An email signature for Gmail, Outlook and Apple Mail | `previews/email-signature.png` |
| `video-call-background.html` | 1920 × 1080 | A calm background for Teams, Zoom and Google Meet, with the mark in a corner | `previews/video-call-background.png` |

## Changing the words

1. **Copy the template** if you're making a new piece, and keep the copy in this folder, `design-system/templates/`: its `../logo/`, `../captain/` and `../tokens/` paths only work from a folder directly inside `design-system/`. Anywhere else, change those paths to point at the same files.
2. **Edit only the block marked `EDIT THE WORDS HERE`** at the top of the file. The layout reads its words from there.
3. **Take every line from [`facts.md`](../brand/facts.md), word for word,** including its apostrophes. If the line you need isn't there, leave `[NEEDED: …]` and ask; never write a claim of your own.
4. **Coral highlight:** wrap one phrase of a headline in `*stars*` to set it in coral. One per image or slide, or none. Coral text only at headline size.
5. **The Captain:** set `captain` to one of the [12 expressions](../captain/README.md#the-12-expressions) (`smile`, `hello`, `talking`, `listening`, `thinking`, `got-it`, `sorry`, `curious`, `sleepy`, `confident`, `laughing`, `surprised`) to suit the message. He stands on coral soft, never on ink or coral.
6. **Render it** (below), open the PNG and look at it: nothing cut off, nothing touching an edge, the headline on the lines you meant.

## Rendering

From the kit's root, with Google Chrome installed and an internet connection (Satoshi loads from Fontshare):

```sh
sh tools/still.sh design-system/templates/share-image.html design-system/templates/previews/share-image.png 1200 630
sh tools/still.sh design-system/templates/linkedin-post.html design-system/templates/previews/linkedin-post-1200x1200.png 1200 1200
sh tools/still.sh "design-system/templates/linkedin-post.html#1080x1350" design-system/templates/previews/linkedin-post-1080x1350.png 1080 1350
sh tools/still.sh design-system/templates/youtube-thumbnail.html design-system/templates/previews/youtube-thumbnail.png 1280 720
sh tools/still.sh "design-system/templates/slides.html#slide-1" design-system/templates/previews/slides-1-cover.png 1920 1080
sh tools/still.sh design-system/templates/email.html design-system/templates/previews/email.png 680 830
sh tools/still.sh design-system/templates/email-signature.html design-system/templates/previews/email-signature.png 640 290
sh tools/still.sh design-system/templates/video-call-background.html design-system/templates/previews/video-call-background.png 1920 1080
```

The last two numbers are the size in CSS pixels; the PNG comes out at twice that. Change the output path when you make a new piece, so the previews here stay as they are. Put the address in quotes when it has a `#`.

## Slides

- **Present:** open `slides.html` in Chrome and go full screen. Arrow keys, Page Up, Page Down and the space bar move between slides, and each slide scales to fit the screen.
- **PDF:** print (Cmd or Ctrl + P), choose Save as PDF, set Margins to None and turn on Background graphics. You get one 16:9 page per slide.
- **One slide as a PNG:** add `#slide-N` to the address, as in the rendering commands (`#slide-1` to `#slide-6`).
- **Add a slide:** copy a `<div class="frame">…</div>` block, give its slide the next `id`, and add its words to the block at the top.
- **The client story** names only a client listed in `facts.md`, with its figures and labels exactly as listed. The figures are the client's own; the slide says so and links to the client's page. No client logos: they aren't in this kit.
- **The sample call** carries its disclosure from `facts.md`, word for word. "Example call" goes with a scripted example and "Real AI call" only with one of the six recordings. Speakers are Agent and Caller, never a person's name.
- **The close** is on ink, with the white logo and the one coral button.

## Email and signature

1. Edit the words, open the file in Chrome, select all (Cmd or Ctrl + A) and copy.
2. Paste into a new message (`email.html`) or into the signature settings (`email-signature.html`) of Gmail, Outlook or Apple Mail.
3. Send it to yourself and check it on a phone before it goes to anyone else.

- **The logo travels:** both files show the logo from this kit, and when you copy, its address switches to the same file hosted on talkcaptain.com (`https://talkcaptain.com/brand/talkcaptain-logo-email.png`, identical to `../logo/full-logo/talkcaptain-logo-color-600w.png`). An image on your own computer would arrive broken.
- **Fonts:** mail apps can't load Satoshi reliably. It shows where the reader has it installed and falls back to the system sans-serif elsewhere; the layout holds either way.
- **One ask, one button,** in ink. Never colour a link coral.
- **The footer** carries the company line and the address from `facts.md`, and nothing more. The signature names only Vivek Kumar, or the colleague whose signature it is.
- **Sending** is a person's job: agents prepare the draft.

## Video-call background

Render the PNG (above), then upload it:
- **Teams:** Video effects (Background filters), Add new, choose the PNG.
- **Zoom:** Settings, Background & Effects, Virtual Backgrounds, the + button, Add image.
- **Google Meet:** Apply visual effects, Backgrounds, the + button, upload.

You sit in the middle, so the middle stays empty; the mark sits inside a safe margin, because apps crop the edges. Your own preview may show the mark reversed, because call apps mirror your self-view; other people see it the right way round. In the `SETTINGS` block, `corner` moves the mark to the top right and `bars: true` adds a quiet line of voice bars opposite it.

## Rules for every template

- Words from [`facts.md`](../brand/facts.md) only; button labels from [voice and copy](../brand/voice-and-copy.md#calls-to-action).
- The real [logo](../logo/README.md) and [Captain](../captain/README.md) files, never redrawn, never on coral, never in a badge. The Captain on white, canvas or coral soft.
- Canvas, white and ink carry the image; coral marks one thing. No gradients, glows or stock photos, and nothing from the never list in [imagery](../icons-and-imagery/icons-and-imagery.md).
- Satoshi 500 for headings and 400 for text, loaded from Fontshare. Font files never go into this repo.
- Check the finished piece against [the design system](../README.md) before a person posts or sends it.
