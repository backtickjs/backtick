import { cs } from "@backtickjs/core";
import { LOGO_HEIGHT, LOGO_PATHS, LOGO_WIDTH } from "../marks.js";

// A caller gives a width and the height follows, so the two can never
// disagree. `currentColor`, so the mark takes the ink of whatever holds it and
// dark mode needs no second copy of the art. `width`/`height` as attributes,
// which is what reserves the space while the page is still drawing.
export const Logo = cs`(props: { width?: number }) => (
  <svg
    width={props.width ?? 172}
    height={Math.round(((props.width ?? 172) * $LOGO_HEIGHT) / $LOGO_WIDTH)}
    class="block h-auto"
    viewBox={"0 0 " + $LOGO_WIDTH + " " + $LOGO_HEIGHT}
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    {$LOGO_PATHS.map((d) => (
      <path d={d} />
    ))}
  </svg>
)`;
