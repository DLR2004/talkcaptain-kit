/** 0:42, 2:16, 1:02:05: call lengths and player times. */
export function formatTime(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = String(s % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${ss}` : `${m}:${ss}`;
}

/** 240 KB, 1.2 MB: file sizes in the knowledge base. */
export function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1).replace(/\.0$/, "")} MB`;
}

/**
 * Bar heights (0 to 1) for a decorative waveform, the same for the same key every time, so a
 * call's waveform never changes between visits. A soft envelope keeps it from reading as noise.
 */
export function barHeights(key: string, count: number): number[] {
  let h = 2166136261;
  for (let i = 0; i < key.length; i++) h = Math.imul(h ^ key.charCodeAt(i), 16777619) >>> 0;
  return Array.from({ length: count }, (_, i) => {
    h = (Math.imul(h, 1103515245) + 12345) >>> 0;
    const envelope = 0.55 + 0.45 * Math.sin((i / count) * Math.PI * 3.2);
    return 0.18 + 0.82 * ((h % 1000) / 1000) * envelope;
  });
}
