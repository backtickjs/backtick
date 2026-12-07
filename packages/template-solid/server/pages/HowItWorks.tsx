import { cs } from "@backtickjs/core";

const steps = [
  {
    title: "Each route on your server is a page",
    text: "server/index.tsx sends this page, and Home links to it.",
    code: 'c.html(await toHtml("How it works", <HowItWorks />))',
  },
  {
    title: "Code in cs`…` runs in the browser",
    text: "Everything outside it runs on your server, and server components run once per request. Inside it, ${…} runs on your server first.",
    code: "const Counter = cs`() => { … }`;",
  },
  {
    title: "$ puts a value into client code",
    text: "In server/pages/Home.tsx, $createSignal is a client import and $Counter a client component, both used in the browser.",
    code: "$createSignal(0)",
  },
  {
    title: "Client imports come from the client",
    text: 'An import marked backtick: "client" loads from client/index.ts in the browser. Adding a package there needs a new build.',
    code: 'with { backtick: "client" }',
  },
  {
    title: "Deploying your server updates pages",
    text: "Pages aren't built ahead of time: after a deploy, browsers get the new ones the next time they load them.",
    code: "pnpm build && pnpm start",
  },
];

function Fact(props: {
  index: number;
  title: string;
  text: string;
  code: string;
}) {
  const step = String(props.index + 1);
  const delay = `${props.index * 90}ms`;
  return cs`(
    <section class="card fact" style={{ "animation-delay": $delay }}>
      <h2 class="heading">
        <span class="step">{$step}</span>
        {$props.title}
      </h2>
      <p class="small secondary">{$props.text}</p>
      <pre class="block">
        <code class="code">{$props.code}</code>
      </pre>
    </section>
  )`;
}

export function HowItWorks() {
  const facts = steps.map((step, index) => <Fact index={index} {...step} />);
  return cs`(
    <main class="screen">
      <a href="/">← Home</a>
      {$facts}
    </main>
  )`;
}
