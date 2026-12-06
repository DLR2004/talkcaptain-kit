# Video

From an idea to a rendered MP4: a product explainer, a social clip, a sample-call clip, a logo sting or a client-story clip.

## Stages

| Stage | Does | Reads | Writes |
|---|---|---|---|
| `stages/01-script/` | Writes the script and on-screen words | The request, the video script guide | `output/[slug]-script.md` |
| `stages/02-spec/` | Turns the script into scenes, timings and compositions | The script, the video system | `output/[slug]-spec.md` |
| `stages/03-build/` | Builds the compositions and params | The spec, the compositions | `output/[slug]/` |
| `stages/04-render/` | Renders, checks frames and delivers | The build | `output/[slug]-[size].mp4` |

## What to load

| Stage | Load | Don't load |
|---|---|---|
| 01 script | `writing/channels/video-scripts.md`, `design-system/brand/facts.md`, `design-system/brand/voice-and-copy.md` | `documentation/` |
| 02 spec | The script, `video/README.md`, `video/motion-for-video.md` | `writing/` |
| 03 build | The spec, `video/compositions/`, `design-system/motion/README.md`, `design-system/captain/README.md` | `documentation/` |
| 04 render | The build, `video/README.md` | Everything else |

## Short jobs

A new end card or title card with one line of text needs only the composition's params file and `video/README.md`.
