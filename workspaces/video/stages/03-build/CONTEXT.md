# Stage 03: Build

Build the video's compositions and params from the spec.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../02-spec/output/` | Full | The plan |
| Compositions | `video/compositions/` | The ones the spec names | What to reuse |
| Motion | `design-system/motion/README.md` | Full file | The brand's motion files |
| Captain | `design-system/captain/README.md` | Full file | How the Captain may appear |

## Process

1. Write a params file per scene, or a new composition where the spec asks for one, in `output/[slug]/`.
2. Preview each scene as a still with `node video/render.mjs <composition> --params <file> --still <seconds>` and fix the layout before rendering motion.
3. Keep coral to accents and the Captain on white, canvas or coral soft.

## Checkpoints

| After step | Agent presents | Person decides |
|---|---|---|
| 2 | Stills of each scene | Whether to render |

## Audit

| Check | Pass condition |
|---|---|
| Look | On-brand stills at each size |
| Words | On-screen words match the script exactly |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Build | `output/[slug]/` | Params and any new compositions |
