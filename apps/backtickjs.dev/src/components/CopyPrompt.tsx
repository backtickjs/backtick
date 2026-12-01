import { cs } from "@backtickjs/core";
import { createSignal } from "solid-js" with { backtick: "client" };

const PROMPT =
  "Create a new Backtick.js app by following https://backtickjs.dev/docs/";

// A prompt to paste into a coding agent, for people who build with one.
export const CopyPrompt = cs`() => {
  const [copied, setCopied] = $createSignal(false);
  const copy = () => {
    window.navigator.clipboard.writeText($PROMPT).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    });
  };

  return (
    <button
      class="inline-flex cursor-pointer items-center rounded-full border border-ink px-[22px] py-[13px] font-sans text-[15px] font-semibold text-ink transition hover:-translate-y-px hover:shadow-lg"
      onclick={copy}
    >
      {copied() ? "Copied" : "Copy prompt"}
    </button>
  );
}`;
