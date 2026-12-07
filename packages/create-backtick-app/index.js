#!/usr/bin/env node
import { parseArgs } from "node:util";
import * as expo from "./expo.js";
import * as solid from "./solid.js";

const templates = new Map([
  ["expo", expo],
  ["solid", solid],
]);

const args = process.argv.slice(2);
const { values, tokens } = parseArgs({
  args,
  options: { template: { type: "string" } },
  allowPositionals: true,
  strict: false,
  tokens: true,
});

const packageManager =
  process.env.npm_config_user_agent?.split("/")[0] ?? "npm";

const template = templates.get(values.template);
if (!template) {
  const problem =
    typeof values.template === "string"
      ? `Unknown template "${values.template}"`
      : "Pick a template";
  const width = Math.max(...[...templates.keys()].map((name) => name.length));
  const choices = [...templates].map(
    ([name, { description }]) =>
      `  ${packageManager} create backtick-app my-app --template ${name.padEnd(width)}   ${description}`,
  );
  console.error(`${problem}:\n\n${choices.join("\n")}\n`);
  process.exit(1);
}

// Every argument but --template, for the template.
const flag = tokens.find((token) => token.name === "template");
await template.create(
  args.toSpliced(flag.index, flag.inlineValue ? 1 : 2),
  packageManager,
);
