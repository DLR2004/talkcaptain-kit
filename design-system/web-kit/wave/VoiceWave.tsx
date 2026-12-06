// TalkCaptain web kit (brand/system/source/webkit/VoiceWave.tsx, copied by webkit.mjs).
// Don't edit this copy. Ask for changes (brand/system/ANIMATIONS.md), then copy the kit again.
/*
 * The brand's voice wave: bars mirrored above and below a centre line, led by one coral bar (like
 * the C), each breathing on its own beat. The website's footer background
 * (site/components/shell/FooterWave.tsx), as a component for any app. Decorative and CSS-only:
 * import voice-wave.css once. It fills its parent, so give the parent a position (relative) and a
 * height; keep it behind content and soft (it is at 45% already). Still under reduced motion.
 */
const COUNT = 72;

let seed = 7;
const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;

/** Heights (share of the band) on the banner's voice envelope: full in the middle, a little
 * quieter at the ends, with a second swell so a long wave doesn't read as one blob. */
const BARS = Array.from({ length: COUNT }, (_, i) => {
  const t = (i + 0.5) / COUNT;
  const envelope = 0.3 + 0.7 * Math.sin(Math.PI * t) ** 0.8;
  const swell = 0.75 + 0.25 * Math.sin(t * Math.PI * 6 - 0.8);
  return {
    height: Math.round(Math.max(6, envelope * swell * (0.55 + 0.45 * rnd()) * 100)),
    beat: (2.8 + rnd() * 1.8).toFixed(2),
    delay: (rnd() * 3).toFixed(2),
  };
});

export function VoiceWave({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={className ? `tc-wave ${className}` : "tc-wave"}>
      {BARS.map((bar, i) => (
        <span
          key={i}
          className={i === 0 ? "tc-wave__bar tc-wave__bar--lead" : "tc-wave__bar"}
          style={{
            height: `${bar.height}%`,
            animationDuration: `${bar.beat}s`,
            animationDelay: `-${bar.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
