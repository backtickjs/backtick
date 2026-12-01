import { cs } from "@backtickjs/core";
import { onCleanup } from "solid-js" with { backtick: "client" };

// The TV Shows app, made with Backtick.js, reporting where its recording is on
// every frame (timeupdate fires only every ~250 ms).
export const Phone = cs`(props: { onTime: (seconds: number) => void }) => (
  <div class="phone mx-auto">
    <video
      src="/videos/tv-shows.mp4"
      autoplay
      muted
      loop
      playsinline
      ref={(video) => {
        const tick = () => {
          props.onTime(video.currentTime);
          frame = requestAnimationFrame(tick);
        };
        let frame = requestAnimationFrame(tick);
        $onCleanup(() => cancelAnimationFrame(frame));
      }}
    />
  </div>
)`;
