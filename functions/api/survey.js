import { questions, batchSize } from "../../src/lib/survey.mjs";

function reply(data, status = 200) {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
}

export async function onRequest({ request, env }) {
  const db = env.SURVEY;
  if (!db) return reply(null, 503);
  try {
    if (request.method === "GET") {
      const { results } = await db.prepare("SELECT question, choice, published FROM counts").all();
      const rows = questions.map(q => q.options.map(() => 0));
      for (const r of results) rows[r.question][r.choice] = r.published;
      return reply({ rows });
    }
    if (request.method !== "POST") return reply(null, 405);
    if (request.headers.get("Origin") !== new URL(request.url).origin) return reply(null, 403);
    if (request.headers.get("Content-Type") !== "application/json" ||
        !(Number(request.headers.get("Content-Length")) > 0 && Number(request.headers.get("Content-Length")) <= 512))
      return reply(null, 400);
    const data = await request.json().catch(() => null);
    const answers = data?.answers;
    if (typeof data?.token !== "string" || !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/.test(data.token) ||
        !Array.isArray(answers) || answers.length !== questions.length ||
        !answers.every((a,i) => Number.isInteger(a) && a >= 0 && a < questions[i].options.length))
      return reply(null, 400);

    // A duplicate receipt rolls back the entire batch. Never store a response row.
    await db.batch([
      db.prepare("INSERT INTO receipts(token) VALUES (?)").bind(data.token),
      ...answers.map((a,i) => db.prepare(
        "INSERT INTO counts(question, choice, votes) VALUES (?, ?, 1) ON CONFLICT(question, choice) DO UPDATE SET votes = votes + 1"
      ).bind(i,a)),
      db.prepare("UPDATE counts SET published = votes WHERE (SELECT SUM(votes) FROM counts WHERE question = 0) % ? = 0").bind(batchSize),
    ]);
    return reply({ ok: true });
  } catch (e) {
    if (String(e).includes("UNIQUE constraint failed: receipts.token")) return reply({ ok: true });
    return reply(null, 503);
  }
}
