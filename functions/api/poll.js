import { weekly } from "../../src/lib/weekly.mjs";

export async function onRequest({ request, env }) {
  const reply = (data, status = 200) =>
    Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
  const db = env.SURVEY;
  const poll = weekly();
  if (!db) return reply(null, 503);
  try {
    if (request.method === "POST") {
      if (request.headers.get("Origin") !== new URL(request.url).origin)
        return reply(null, 403);
      const size = Number(request.headers.get("Content-Length"));
      if (
        request.headers.get("Content-Type") !== "application/json" ||
        !(size > 0 && size <= 512)
      )
        return reply(null, 400);
      const data = await request.json().catch(() => null);
      if (
        !data ||
        typeof data.token !== "string" ||
        !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/.test(data.token) ||
        !Number.isInteger(data.choice) ||
        data.choice < 0 ||
        data.choice >= poll.options.length
      )
        return reply(null, 400);
      if (data.id !== poll.id) return reply(null, 409);
      try {
        await db.batch([
          db
            .prepare("INSERT INTO poll_receipts(week,token) VALUES (?,?)")
            .bind(poll.id, data.token),
          db
            .prepare(
              "INSERT INTO poll_counts(week,choice,votes) VALUES (?,?,1) ON CONFLICT(week,choice) DO UPDATE SET votes=votes+1",
            )
            .bind(poll.id, data.choice),
        ]);
      } catch (e) {
        if (!String(e).includes("UNIQUE constraint failed: poll_receipts."))
          throw e;
      }
    } else if (request.method !== "GET") return reply(null, 405);
    const { results } = await db
      .prepare("SELECT choice,votes FROM poll_counts WHERE week=?")
      .bind(poll.id)
      .all();
    const counts = poll.options.map(() => 0);
    for (const row of results) counts[row.choice] = row.votes;
    return reply({ ...poll, counts });
  } catch {
    return reply(null, 503);
  }
}
