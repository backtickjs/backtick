// mcp.backtickjs.com's Vercel Function, where Vercel looks for it: the MCP
// endpoint the hosts connect to, at the root, and sign-in for it. Apps are answered at
// their own hosts, <id>.backtickjs.app, by apps/backtickjs.app.
import {
  createMcpHandler,
  getOAuthProtectedResourceMetadataUrl,
  hostHeaderValidationResponse,
  localhostAllowedHostnames,
  type OAuthMetadata,
  oauthMetadataResponse,
  requireBearerAuth,
} from "@modelcontextprotocol/server";
import { Hono } from "hono";
import { secureHeaders } from "hono/secure-headers";
import { ownerOf, verifier } from "./function/auth.ts";
import { reviewSignIn } from "./function/review.ts";
import { tools } from "./function/tools.ts";
// Compiled by `tspc` first: the pages are Backtick.js scripts.
import { consentPage } from "../web/dist/index.js";

const mcp = createMcpHandler((context) => tools(ownerOf(context.authInfo)));

// This machine, the project's domains and the deployment's own hostnames: a
// page in the browser can't reach the endpoint by pointing another domain at
// it.
const hostnames = [
  ...localhostAllowedHostnames(),
  "mcp.backtickjs.com",
  process.env.VERCEL_URL,
  process.env.VERCEL_BRANCH_URL,
  process.env.VERCEL_PROJECT_PRODUCTION_URL,
].filter((hostname) => hostname !== undefined);

const app = new Hono();

// OpenAI's proof that Backtick owns this domain, for its plugin directory: the
// token alone, as plain text.
app.get("/.well-known/openai-apps-challenge", (c) =>
  c.text("_WJGQ_PhZ95I9ijCjlLSJ3UiEwfZtP768Ezmb8D62Hw"),
);

// Where a host finds out how to sign in: this endpoint is a resource whose
// tokens Supabase's OAuth server issues.
app.get(
  "/.well-known/*",
  async (c) =>
    oauthMetadataResponse(c.req.raw, {
      oauthMetadata: await authorizationServer(),
      resourceServerUrl: new URL("/", c.req.url),
      resourceName: "Backtick",
    }) ?? c.notFound(),
);

// Where Supabase sends a user to allow a host: Authentication → OAuth Server →
// Authorization Path.
// The consent page can't be framed by another site, so it can't be clicked
// through.
app.get(
  "/oauth/consent",
  secureHeaders({
    xFrameOptions: "DENY",
    contentSecurityPolicy: { frameAncestors: ["'none'"] },
  }),
  async (c) => c.html(await consentPage()),
);

// The review account's code, from the consent page: a one-time sign-in for
// it, or a 401 for anything else.
app.post("/oauth/review-code", async (c) => {
  const body = await c.req.json().catch(() => ({}));
  const tokenHash = await reviewSignIn(body.email, body.code);
  return tokenHash === undefined
    ? c.json({}, 401, { "cache-control": "no-store" })
    : c.json({ tokenHash }, 200, { "cache-control": "no-store" });
});

// Each request carries the user's access token. Without a valid one, a 401
// that points at the documents above.
app.all("/", async (c) => {
  const rejected = hostHeaderValidationResponse(c.req.raw, hostnames);
  if (rejected !== undefined) {
    return rejected;
  }
  const auth = await requireBearerAuth({
    verifier,
    resourceMetadataUrl: getOAuthProtectedResourceMetadataUrl(
      new URL("/", c.req.url),
    ),
  })(c.req.raw);
  return auth instanceof Response
    ? auth
    : mcp.fetch(c.req.raw, { authInfo: auth });
});

// Supabase's OAuth server's own discovery document, fetched once per instance.
let metadata: Promise<OAuthMetadata> | undefined;
function authorizationServer(): Promise<OAuthMetadata> {
  metadata ??= fetch(
    `${process.env.SUPABASE_URL}/.well-known/oauth-authorization-server/auth/v1`,
  ).then(async (response) => {
    if (!response.ok) {
      metadata = undefined;
      throw new Error(`Supabase's OAuth server answered ${response.status}.`);
    }
    return (await response.json()) as OAuthMetadata;
  });
  return metadata;
}

export default app;
