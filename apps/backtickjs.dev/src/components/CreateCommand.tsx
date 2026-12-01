import { cs } from "@backtickjs/core";
import { createSignal } from "solid-js" with { backtick: "client" };

const COMMAND = "npx create-expo-app@latest -t @backtickjs/template-expo";

// The command that creates an app, with the page's one primary button: Copy.
export const CreateCommand = cs`() => {
  const [copied, setCopied] = $createSignal(false);
  const copy = () => {
    window.navigator.clipboard.writeText($COMMAND).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    });
  };

  return (
    <div class="inline-flex max-w-full items-center gap-3 rounded-full border border-ink py-1.5 pr-1.5 pl-4 font-mono text-[13px] sm:pl-5 sm:text-[15px]">
      <span class="scrollbar-none overflow-x-auto whitespace-nowrap">
        <span class="text-muted select-none">{"$ "}</span>
        {$COMMAND}
      </span>
      <button
        class="flex-none cursor-pointer rounded-full border border-ink bg-ink px-3.5 py-2 font-sans text-sm font-medium text-paper sm:px-4 transition hover:opacity-90"
        onclick={copy}
      >
        {copied() ? "Copied" : "Copy"}
      </button>
    </div>
  );
}`;
