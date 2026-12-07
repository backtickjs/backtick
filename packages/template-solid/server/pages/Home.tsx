// Server and client code share this file. Server imports, as usual:
import { cs } from "@backtickjs/core";

// Client imports. Use them only inside client scripts, cs`…`, spliced in with $:
import { createSignal } from "solid-js" with { backtick: "client" };

// A client component: it runs in the browser, like any Solid component.
const Counter = cs`() => {
  const [count, setCount] = $createSignal(0);
  return (
    <button type="button" class="button" onClick={() => setCount(count() + 1)}>
      Clicked {count()} {count() === 1 ? "time" : "times"}
    </button>
  );
}`;

// A server component: it runs on your server for each request.
export function Home() {
  return cs`(
    <main class="screen">
      <img src="/logo.png" alt="" class="logo" />
      <h1 class="title">
        Welcome to <span class="tint">Backtick.js</span>
      </h1>
      <p class="secondary">Every page in this app comes from your server.</p>
      <p class="code secondary label">Get started</p>
      <section class="card">
        <div class="row">
          <span class="small">Try editing</span>
          <code class="code">server/pages/Home.tsx</code>
        </div>
        <div class="row">
          <span class="small">Client state</span>
          <$Counter />
        </div>
        <div class="row">
          <span class="small">Learn more</span>
          <a class="small" href="/how-it-works">
            How it works →
          </a>
        </div>
      </section>
    </main>
  )`;
}
