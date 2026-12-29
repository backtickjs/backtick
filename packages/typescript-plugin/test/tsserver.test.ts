import assert from "node:assert/strict";
import { fork } from "node:child_process";
import {
  mkdirSync,
  mkdtempSync,
  realpathSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, it } from "node:test";

// The plugin in the server an editor runs. Unlike a language service made by
// hand, its projects read from the decorated service as they update.
const project = realpathSync(mkdtempSync(join(tmpdir(), "tsserver-")));
const packages = join(project, "node_modules", "@backtickjs");
mkdirSync(packages, { recursive: true });
symlinkSync(
  join(import.meta.dirname, ".."),
  join(packages, "typescript-plugin"),
);
symlinkSync(
  join(import.meta.dirname, "..", "node_modules", "@backtickjs", "core"),
  join(packages, "core"),
);
writeFileSync(
  join(project, "tsconfig.json"),
  JSON.stringify({
    compilerOptions: { module: "nodenext", strict: true, types: [] },
  }),
);
const server = fork(
  createRequire(import.meta.url).resolve("typescript/lib/tsserver.js"),
  [
    "--useNodeIpc",
    "--disableAutomaticTypingAcquisition",
    "--globalPlugins",
    "@backtickjs/typescript-plugin",
    "--pluginProbeLocations",
    project,
  ],
  { silent: true },
);
after(() => {
  server.kill();
  rmSync(project, { recursive: true, force: true });
});

interface Response {
  readonly type: string;
  readonly request_seq?: number;
  readonly success?: boolean;
  readonly message?: string;
  readonly body?: unknown;
}

let seq = 0;
function request(command: string, args: object): Promise<any> {
  const id = ++seq;
  return new Promise((resolve, reject) => {
    const listen = (response: Response) => {
      if (response.type === "response" && response.request_seq === id) {
        server.off("message", listen);
        if (response.success) {
          resolve(response.body);
        } else {
          reject(new Error(response.message));
        }
      }
    };
    server.on("message", listen);
    server.send({ seq: id, type: "request", command, arguments: args });
  });
}

async function open(name: string, source: string) {
  const file = join(project, name);
  writeFileSync(file, source);
  await request("updateOpen", { openFiles: [{ file }] });
  return {
    file,
    errors: async () =>
      (await request("semanticDiagnosticsSync", { file })).map(
        ({ text }: { text: string }) => text,
      ),
  };
}

it("checks a file, and again after each edit", async () => {
  const { file, errors } = await open(
    "edited.ts",
    `import { cs } from "@backtickjs/core";
const count = 1;
export const next = cs\`$count + 1\`;
`,
  );
  // Replaces the `length` characters after the third line's `cs` and backtick.
  const replace = (length: number, newText: string) =>
    request("updateOpen", {
      changedFiles: [
        {
          fileName: file,
          textChanges: [
            {
              start: { line: 3, offset: 24 },
              end: { line: 3, offset: 24 + length },
              newText,
            },
          ],
        },
      ],
    });
  assert.deepEqual(await errors(), []);
  await replace("$count".length, "$missing");
  assert.match((await errors()).join(), /Cannot find name/);
  await replace("$missing".length, "$count");
  assert.deepEqual(await errors(), []);

  const hover = await request("quickinfo", { file, line: 3, offset: 26 });
  assert.equal(hover.displayString, "const count: 1");
});

it("types a default import as the package's default export", async () => {
  // A CommonJS package, whose default is all of its exports to Node.
  const slider = join(project, "node_modules", "slider");
  mkdirSync(slider);
  writeFileSync(join(slider, "package.json"), '{ "name": "slider" }');
  writeFileSync(
    join(slider, "index.d.ts"),
    "export default class Slider { constructor(value: number); }",
  );
  const { errors } = await open(
    "default.mts",
    `import { prelude } from "@backtickjs/core";
const cs = prelude\`import Slider from "slider";\`;
export const make = cs\`(): Slider => new Slider(1)\`;
`,
  );
  assert.deepEqual(await errors(), []);
});
