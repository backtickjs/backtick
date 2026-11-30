import { it } from "node:test";
import { type Client, cs } from "@backtickjs/core";
import type { JSX } from "solid-js";
import { snapshotCase } from "../snapshotCase.ts";

async function fetchGreeting() {
  return "hello";
}

// A spliced host expression evaluates in the template's own scope — the
// compiled output wraps it in no function — so `await` works wherever the
// template itself may await, here in an async test, whether the script is an
// expression or has statements.
it("awaitInSplice", async (t) => {
  await snapshotCase(t, "awaitInSplice", cs.lift(0 || (() => (cs.splice(cs.awaited(fetchGreeting()))) + "!")()));
});

const awaitInStatementsSplice = cs.lift(0 || (() => () => {
  const __cs_greeting = (cs.splice(cs.awaited(fetchGreeting())));
  return __cs_greeting + "!";
})());

it("awaitInStatementsSplice", async (t) => {
  await snapshotCase(
    t,
    "awaitInStatementsSplice",
    cs.lift(0 || (() => (cs.splice((awaitInStatementsSplice)))())()),
  );
});

// The same `await`, in a splice that is a child of a component tag, which
// the typechecker reads as JSX in a function of its own: awaited there too.
const Badge = cs.lift(0 || (() => (__cs_props: { children: JSX.Element }) => <b>{__cs_props.children}</b>)());

it("awaitInTagChildSplice", async (t) => {
  await snapshotCase(
    t,
    "awaitInTagChildSplice",
    cs.lift(0 || (() => (void (Badge), (($Badge) => <$Badge>{(cs.splice(cs.awaited(fetchGreeting())))}</$Badge>)(cs.splice((Badge)))))()),
  );
});

// A tag in a function the script writes, in a script that awaits: that
// function isn't async, so the tag's isn't awaited there.
it("awaitBesideMappedTag", async (t) => {
  await snapshotCase(
    t,
    "awaitBesideMappedTag",
    cs.lift(0 || (() => (
      <p>
        {(cs.splice(cs.awaited(fetchGreeting())))}
        {[1, 2].map((__cs_n: number) => (
          (void (Badge), (($Badge) => <$Badge>{__cs_n}</$Badge>)(cs.splice((Badge))))
        ))}
      </p>
    ))()),
  );
});

// A splice is evaluated on the host when its script is, whatever client code
// it's written inside, so an `await` in it is the host's `await` there too:
// inside a function the script writes, and inside a script nested in a splice.
it("awaitInClientArrowSplice", async (t) => {
  await snapshotCase(
    t,
    "awaitInClientArrowSplice",
    cs.lift(0 || (() => (() => (cs.splice(cs.awaited(fetchGreeting()))) + "!")())()),
  );
});

it("awaitInFunctionScriptSplice", async (t) => {
  await snapshotCase(
    t,
    "awaitInFunctionScriptSplice",
    cs.lift(0 || (() => (__cs_name: string) => (cs.splice(cs.awaited(fetchGreeting()))) + ", " + __cs_name)()),
  );
});

it("awaitInCallbackSplice", async (t) => {
  await snapshotCase(
    t,
    "awaitInCallbackSplice",
    cs.lift(0 || (() => [1, 2].map((__cs_n: number) => (cs.splice(cs.awaited(fetchGreeting()))) + __cs_n))()),
  );
});

it("awaitInNestedScriptSplice", async (t) => {
  const nested = cs.lift(0 || (() => (cs.splice(cs.lift(0 || (() => (cs.splice(cs.awaited(fetchGreeting()))) + "!")()))) + "?")());
  await snapshotCase(t, "awaitInNestedScriptSplice", nested);
});

// A script whose splices await nothing keeps its own value's type, a promise
// included, even in an async function: only an awaiting splice makes the
// script's function async.
export async function rows() {
  const response: Client<Promise<Response>> = cs.lift(0 || (() => fetch("/rows"))());
  return response;
}
