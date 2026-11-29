import { DEFAULT_TUNER, parseSubtitles, type ParsedSubtitles, type Tuner } from "@submirror/subtitles";

export { DEFAULT_TUNER, getTuner, TUNERS, type Tuner } from "@submirror/subtitles";
export { discoverSubtitles } from "./discover.ts";

export async function loadSubtitles(path: string, tuner: Tuner = DEFAULT_TUNER): Promise<ParsedSubtitles> {
  return parseSubtitles(path, new Uint8Array(await Bun.file(path).arrayBuffer()), tuner);
}
