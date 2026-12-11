import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { quizFactices } from "./fixtures.ts";

const app = new Hono().basePath("/api");

app.get("/health", (c) => c.json({ ok: true }));

app.get("/quizzes", (c) => c.json(quizFactices));

const port = Number(process.env.PORT ?? 8787);

serve({ fetch: app.fetch, port }, (info) => {
  console.log(`lemmanade api → http://localhost:${info.port}/api`);
});
