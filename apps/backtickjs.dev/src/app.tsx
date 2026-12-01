import { Hono } from "hono";
import { appendTrailingSlash } from "hono/trailing-slash";
import { toHtml } from "./html.js";
import { NOT_FOUND, urlOf } from "./pages.js";
import { PROJECT_FILES, QUICK_START } from "./pages/Docs.js";
import { Home } from "./pages/Home.js";

// The site's routes, as Vercel's function and the preview serve them.
export const app = new Hono();

// A page's address without its slash, `/docs`, goes to the page, `/docs/`.
app.use(appendTrailingSlash());

app.get("/", async (context) =>
  context.html(
    await toHtml({
      path: "/",
      Page: Home,
      title: "Backtick · Fully server-driven React Native",
      description:
        "Fully server-driven React Native. Write every screen in React, on" +
        " your server: layout, data and behaviour. Changes ship with" +
        " your next deploy, not your next app store release.",
    }),
  ),
);

// The docs, served as HTML.
app.get("/docs/", (context) => context.html(QUICK_START));
app.get("/docs/project-files/", (context) => context.html(PROJECT_FILES));

app.get("/react-summit-talk", (context) =>
  context.redirect(
    "https://gitnation.com/contents/vibe-code-react-native-apps-from-your-phone-no-computer-needed",
    302,
  ),
);

// What search engines read: every page.
app.get("/sitemap.xml", (context) => {
  const urls = app.routes
    .filter(({ method, path }) => method === "GET" && path.endsWith("/"))
    .map(({ path }) => `  <url><loc>${urlOf(path)}</loc></url>`);
  return context.body(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`,
    200,
    { "content-type": "application/xml" },
  );
});

app.get("/robots.txt", (context) =>
  context.text(`User-agent: *
Allow: /

Sitemap: ${urlOf("/")}sitemap.xml
`),
);

app.notFound(async (context) => context.html(await toHtml(NOT_FOUND), 404));
