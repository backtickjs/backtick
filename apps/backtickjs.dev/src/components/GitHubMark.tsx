import { cs } from "@backtickjs/core";
import { GITHUB_PATH } from "../marks.js";

// The mark is square, so a caller gives one number and both sides follow.
// `currentColor`, so it takes the ink of whatever holds it and dark mode needs
// no second copy of the art. `width`/`height` as attributes, which is what
// reserves the space while the page is drawing.
export const GitHubMark = cs`(props: { size?: number }) => (
  <svg
    width={props.size ?? 24}
    height={props.size ?? 24}
    class="block"
    viewBox="0 0 16 16"
    fill="currentColor"
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d={$GITHUB_PATH} />
  </svg>
)`;
