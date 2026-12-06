"use client";
// TalkCaptain web kit: generated from the website (site/components/ui/character/Character.tsx at b709f85) by brand/system/source/webkit.mjs.
// Don't edit this copy. Ask for changes (brand/system/ANIMATIONS.md), then copy the kit again.


import { useEffect, useRef } from "react";
import type { Drive } from "./engine";
import { BODY_PIVOT, CAP_PIVOT, REST, VIEWBOX } from "./space";

/*
 * A live character: the Captain (with his cap) or a crew member. Three layers in one box: the
 * glossy body (a small image, so phones don't redraw blur filters), the face (SVG paths the
 * engine reshapes every frame) and the Captain's cap (an image with its own pivot).
 * The first paint is a resting face; the frame loop loads once the page is interactive.
 * Decorative: it mirrors the conversation that the captions and status text already describe.
 */
export type CharacterName = "captain" | "amy" | "zoe";

const [VX, VY, VW, VH] = VIEWBOX;
const pct = (v: number, of: number) => `${(v / of) * 100}%`;
const BODY_ORIGIN = `${pct(BODY_PIVOT[0] - VX, VW)} ${pct(BODY_PIVOT[1] - VY, VH)}`;
const CAP_ORIGIN = `${pct(CAP_PIVOT[0] - VX, VW)} ${pct(CAP_PIVOT[1] - VY, VH)}`;
const INK = "#121417";

export function Character({
  who,
  drive,
  follow = true,
  seed,
  className,
}: {
  who: CharacterName;
  /** What's happening, read every frame (talking, listening…). Idle when left out. */
  drive?: () => Drive;
  /** Follow the visitor's pointer with the eyes (desktop) */
  follow?: boolean;
  seed?: number;
  /** Sets the width; the height follows the character's proportions */
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const cap = useRef<HTMLDivElement>(null);
  const eyes = useRef<SVGGElement>(null);
  const eyeL = useRef<SVGPathElement>(null);
  const eyeR = useRef<SVGPathElement>(null);
  const mouth = useRef<SVGPathElement>(null);
  const driveRef = useRef(drive);
  useEffect(() => {
    driveRef.current = drive;
  }, [drive]);

  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stop = () => {};
    let cancelled = false;
    void import("./loop").then(({ animate }) => {
      if (cancelled) return;
      stop = animate(
        {
          root: el,
          body: body.current,
          cap: cap.current,
          eyes: eyes.current,
          eyeL: eyeL.current,
          eyeR: eyeR.current,
          mouth: mouth.current,
        },
        {
          follow,
          seed: seed ?? Math.round(Math.random() * 1000),
          drive: () => driveRef.current?.(),
        },
      );
    });
    return () => {
      cancelled = true;
      stop();
    };
  }, [follow, seed]);

  return (
    <div
      ref={root}
      aria-hidden="true"
      className={className ? `tc-character ${className}` : "tc-character"}
      style={{ aspectRatio: `${VW} / ${VH}` }}
    >
      {/* the shadow stays on the ground while he sways */}
      <span className="tc-character__shadow" />
      <div
        ref={body}
        className="tc-character__layer tc-character__moving"
        style={{ transformOrigin: BODY_ORIGIN }}
      >
        <div
          className="tc-character__layer tc-character__image"
          style={{ backgroundImage: `url(/characters/${who}/body.webp)` }}
        />
        <svg viewBox={VIEWBOX.join(" ")} className="tc-character__layer tc-character__face">
          <g ref={eyes}>
            <path
              ref={eyeL}
              d={REST.eyeL}
              fill={INK}
              stroke={INK}
              strokeWidth={12}
              strokeLinejoin="round"
            />
            <path
              ref={eyeR}
              d={REST.eyeR}
              fill={INK}
              stroke={INK}
              strokeWidth={12}
              strokeLinejoin="round"
            />
          </g>
          <path
            ref={mouth}
            d={REST.mouth}
            fill={INK}
            stroke={INK}
            strokeWidth={14}
            strokeLinejoin="round"
          />
        </svg>
        {who === "captain" && (
          <div
            ref={cap}
            className="tc-character__layer tc-character__image tc-character__moving"
            style={{
              backgroundImage: "url(/characters/captain/cap.webp)",
              transformOrigin: CAP_ORIGIN,
            }}
          />
        )}
      </div>
    </div>
  );
}
