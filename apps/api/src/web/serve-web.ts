import { serveStatic } from "@hono/node-server/serve-static";
import { Hono } from "hono";

/*
 * In production, one service serves both the API and the built web app (apps/web/dist):
 * the browser sees a single origin, as with Vite's proxy in dev, so no CORS is needed.
 *
 * Order matters:
 *   1. /api/*: the API; an unknown /api route is a JSON 404, never the web app.
 *   2. Files of the build (JS, CSS, fonts…).
 *   3. Any other path (/quiz/…, /decouverte…) gets index.html: React Router handles it in the browser.
 */
export function withWebApp(api: Hono<any>, webRoot: string) {
  const server = new Hono();
  server.route("/", api);
  server.all("/api/*", (c) => c.json({ error: "not_found" }, 404));

  // Vite puts a content hash in /assets/* file names: a new build means new names, so the browser
  // may keep them forever. index.html (and any app route) must always be revalidated.
  // Set after the response exists: serveStatic's onFound runs too late to add headers.
  server.use("/*", async (c, next) => {
    await next();
    if (!c.res.ok) return;
    c.res.headers.set(
      "Cache-Control",
      c.req.path.startsWith("/assets/") ? "public, max-age=31536000, immutable" : "no-cache",
    );
  });
  server.use("/*", serveStatic({ root: webRoot }));
  server.get("*", serveStatic({ root: webRoot, path: "index.html" }));
  return server;
}
