import type { CodeInformation } from "./CodeInformation.js";

export type Segment =
  | string
  | [
      text: string,
      source: string | undefined,
      sourceOffset: number,
      length: number,
      // the editor behavior of the mapped node the text was attributed to
      data?: CodeInformation,
    ];

// Not `segments.push(...more)`: a very large script has more segments than a
// call can take as arguments.
export function append(segments: Segment[], more: Segment[]): void {
  for (const segment of more) {
    segments.push(segment);
  }
}

export function segmentsToString<T extends Segment>(segments: T[]) {
  return segments.map((s) => (typeof s === "string" ? s : s[0])).join("");
}
