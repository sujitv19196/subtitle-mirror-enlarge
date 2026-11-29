export type CueKind = "dialogue" | "sign" | "song";

/** Text with uniform styling. */
export interface Run {
  t: string;
  /** italic */
  i?: true;
}
export type Line = Run[];

export interface Cue {
  id: number;
  start: number;
  end: number;
  kind: CueKind;
  lines: Line[];
}

const MAX_CUE_SECONDS = 600;

/** Cues active at media time t. Cues must be sorted by start. */
export function activeCues(cues: readonly Cue[], t: number, subDelay: number): Cue[] {
  const st = t - subDelay;
  const out: Cue[] = [];
  let lo = 0;
  let hi = cues.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (cues[mid]!.start <= st) lo = mid + 1;
    else hi = mid;
  }
  for (let i = lo - 1; i >= 0; i--) {
    const c = cues[i]!;
    if (c.end > st) out.push(c);
    if (st - c.start > MAX_CUE_SECONDS) break;
  }
  return out.reverse();
}

export function cuePlainText(cue: Pick<Cue, "lines">): string {
  return cue.lines.map((l) => l.map((r) => r.t).join("")).join("\n");
}
