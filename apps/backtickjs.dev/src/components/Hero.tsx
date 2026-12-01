import { cs } from "@backtickjs/core";
import { createSignal } from "solid-js" with { backtick: "client" };
import { CopyPrompt } from "./CopyPrompt.js";
import { CreateCommand } from "./CreateCommand.js";
import { NetworkLog } from "./NetworkLog.js";
import { Phone } from "./Phone.js";

export const Hero = cs`() => {
  const [time, setTime] = $createSignal(0);
  return (
    <div class="grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-[minmax(0,1fr)_auto]">
      <div>
        <h1 class="max-w-[12.5em] text-[clamp(34px,6.4vw,72px)] leading-[1.02] font-extrabold tracking-[-0.045em]">
          {"Fully "}
          <span class="text-shine whitespace-nowrap">server-driven</span>
          {" React\u00a0Native."}
        </h1>
        <p class="mt-[26px] max-w-[720px] text-xl leading-[1.55] text-muted">
          Next.js for mobile. Ship every screen as fast as you deploy your
          server, type-checked and fully native.
        </p>
        <div class="mt-[34px] flex flex-wrap gap-3">
          <$CreateCommand />
          <$CopyPrompt />
        </div>
      </div>
      {/* The log sits on the phone's bottom-left corner, like devtools beside a device. */}
      <div class="relative mx-auto">
        <$Phone onTime={setTime} />
        <div class="relative left-1/2 z-10 -mt-12 w-[min(320px,calc(100vw-32px))] -translate-x-1/2 lg:absolute lg:-bottom-14 lg:-left-40 lg:mt-0 lg:w-72 lg:translate-x-0">
          <$NetworkLog time={time()} />
        </div>
      </div>
    </div>
  );
}`;
