# Design

From a request to a finished visual: a share image, a LinkedIn post image, a YouTube thumbnail, a slide, an email or a banner, built from the templates and the brand files.

## Stages

| Stage | Does | Reads | Writes |
|---|---|---|---|
| `stages/01-brief/` | Pins down the job, the size, the words and the brand files | The request | `output/[slug]-brief.md` |
| `stages/02-concepts/` | Makes two or three directions as stills | The brief, the templates | `output/[slug]-concept-[n].png` |
| `stages/03-build/` | Builds the chosen direction at every size | The chosen concept | `output/[slug]/` |
| `stages/04-check/` | Checks the finished files | The build | `output/[slug]-check.md` |

## What to load

| Stage | Load | Don't load |
|---|---|---|
| 01 brief | `design-system/templates/README.md`, `design-system/brand/facts.md` | `video/`, `documentation/` |
| 02 concepts | The brief, `design-system/templates/`, `design-system/components/components.md`, `design-system/captain/README.md` | `writing/` beyond the words in the brief |
| 03 build | The chosen concept, the template, `design-system/logo/README.md` | Other concepts |
| 04 check | The build, `design-system/README.md` | The brief's background |

## Short jobs

Changing the words on an existing template needs only `design-system/templates/README.md` and `tools/still.sh`.
