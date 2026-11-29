/** Wire protocol. Media times are seconds; wall-clock timestamps are epoch ms. */
import type { Cue } from "@submirror/subtitles";

export { activeCues, cuePlainText, type Cue, type CueKind, type Line, type Run } from "@submirror/subtitles";

export interface Track {
  /** Bumped whenever the cue list changes. */
  generation: number;
  path: string | null;
  format: string | null;
  cues: Cue[];
  error?: string;
}

/** Snapshot of the playback clock; clients extrapolate from it until the next one. */
export interface PlaybackState {
  seq: number;
  /** Media time at serverTs. */
  mediaTime: number;
  serverTs: number;
  rate: number;
  /** Paused, seeking or buffering. */
  frozen: boolean;
  /** Positive = subtitles shown later. */
  subDelay: number;
}

export type ServerMsg =
  | { type: "hello"; version: 1 }
  | { type: "track"; track: Track }
  | { type: "state"; state: PlaybackState }
  | { type: "pong"; t0: number; ts: number }
  | { type: "ended" };

export type ClientMsg =
  | { type: "ping"; t0: number }
  /** Cues that just became visible; ts is in server clock. */
  | { type: "rendered"; generation: number; cueIds: number[]; ts: number };

export function mediaTimeAt(state: PlaybackState, serverNowMs: number): number {
  if (state.frozen) return state.mediaTime;
  return state.mediaTime + ((serverNowMs - state.serverTs) / 1000) * state.rate;
}

/** Whitespace/case-insensitive form for comparing against mpv's sub-text. */
export function normalizeText(s: string): string {
  return s.replace(/\s+/g, "").toLowerCase();
}
