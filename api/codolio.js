const CODOLIO_API = "https://api.codolio.com/user";

function sendJson(res, statusCode, body) {
  if (typeof res.status === "function") return res.status(statusCode).json(body);
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(body));
}

function toDateKey(value) {
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}/.test(value)) return value.slice(0, 10);
  const numeric = Number(value);
  if (!Number.isFinite(numeric) || numeric < 1e8) return null;
  const date = new Date(numeric > 1e12 ? numeric : numeric * 1000);
  return Number.isNaN(date.getTime()) ? null : date.toISOString().slice(0, 10);
}

function getCount(value) {
  if (Number.isFinite(Number(value))) return Number(value);
  if (!value || typeof value !== "object") return null;
  const countKey = Object.keys(value).find(key => /count|submission|activity|total|value/i.test(key));
  return countKey ? getCount(value[countKey]) : null;
}

function calendarFrom(value) {
  if (typeof value === "string") {
    try { return calendarFrom(JSON.parse(value)); } catch { return null; }
  }
  if (Array.isArray(value)) {
    const calendar = {};
    for (const row of value) {
      if (!row || typeof row !== "object") continue;
      const dateField = Object.keys(row).find(key => /date|day|time|timestamp/i.test(key));
      const countField = Object.keys(row).find(key => /count|submission|activity|total|value/i.test(key));
      const date = dateField ? toDateKey(row[dateField]) : null;
      const count = countField ? getCount(row[countField]) : null;
      if (date && count !== null) calendar[date] = count;
    }
    return Object.keys(calendar).length ? calendar : null;
  }

  if (!value || typeof value !== "object") return null;
  const calendar = {};
  for (const [rawDate, rawCount] of Object.entries(value)) {
    const date = toDateKey(rawDate);
    const count = getCount(rawCount);
    if (date && count !== null) calendar[date] = count;
  }
  return Object.keys(calendar).length ? calendar : null;
}

function extractActivity(payload) {
  const candidates = [];
  const preferred = calendarFrom(payload?.data?.dailyActivityStatsResponse?.submissionCalendar)
    || calendarFrom(payload?.dailyActivityStatsResponse?.submissionCalendar);
  const seen = new Set();
  const visit = (node, depth = 0) => {
    if (typeof node === "string" && depth < 9 && node.length < 1000000) {
      try { visit(JSON.parse(node), depth + 1); } catch { /* ignore non-JSON strings */ }
      return;
    }
    if (!node || typeof node !== "object" || depth > 9 || seen.has(node)) return;
    seen.add(node);
    const candidate = calendarFrom(node);
    if (candidate) candidates.push(candidate);
    for (const child of Object.values(node)) visit(child, depth + 1);
  };
  visit(payload);

  const calendar = preferred || candidates.sort((a, b) => Object.keys(b).length - Object.keys(a).length)[0];
  if (!calendar) return null;

  const dates = Object.keys(calendar).filter(date => calendar[date] > 0).sort();
  const now = new Date();
  const today = now.toISOString().slice(0, 10);
  const active = new Set(dates);
  let cursor = new Date(`${today}T00:00:00Z`);
  if (!active.has(today)) cursor.setUTCDate(cursor.getUTCDate() - 1);
  let currentStreak = 0;
  while (active.has(cursor.toISOString().slice(0, 10))) {
    currentStreak += 1;
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }

  let maxStreak = 0;
  let run = 0;
  let previous = null;
  for (const date of dates) {
    const current = new Date(`${date}T00:00:00Z`).getTime();
    run = previous !== null && current - previous === 86400000 ? run + 1 : 1;
    maxStreak = Math.max(maxStreak, run);
    previous = current;
  }

  const findMaxStreak = (node, depth = 0) => {
    if (!node || typeof node !== "object" || depth > 9) return 0;
    let result = 0;
    for (const [key, value] of Object.entries(node)) {
      if (/^(max|longest).*streak/i.test(key) && Number.isFinite(Number(value))) {
        result = Math.max(result, Number(value));
      } else if (value && typeof value === "object") {
        result = Math.max(result, findMaxStreak(value, depth + 1));
      }
    }
    return result;
  };
  maxStreak = Math.max(maxStreak, findMaxStreak(payload));

  const year = now.getUTCFullYear();
  const yearEntries = Object.entries(calendar).filter(([date, count]) => date.startsWith(`${year}-`) && count > 0);
  return {
    year,
    calendar,
    submissions: yearEntries.reduce((sum, [, count]) => sum + count, 0),
    maxStreak,
    currentStreak,
    activeDays: yearEntries.length,
  };
}

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return sendJson(res, 405, { error: "Method not allowed." });
  }

  const token = process.env.CODOLIO_TOKEN;
  if (!token) {
    return sendJson(res, 503, { error: "Codolio stats are not configured yet." });
  }

  try {
    const response = await fetch(CODOLIO_API, {
      headers: {
        Accept: "application/json",
        Authorization: token.startsWith("Bearer ") ? token : `Bearer ${token}`,
        Referer: "https://codolio.com/",
      },
    });

    if (!response.ok) {
      return sendJson(res, response.status === 401 || response.status === 403 ? 502 : 503,
        { error: "Codolio could not return profile stats. Check the token and try again." });
    }

    const payload = await response.json();
    const platforms = payload?.data?.platformProfiles?.platformProfiles;
    if (!Array.isArray(platforms)) {
      return sendJson(res, 502, { error: "Codolio returned an unexpected stats format." });
    }

    const stats = platforms.reduce((total, item) => {
      const counts = item?.totalQuestionStats;
      if (!counts) return total;
      total.solved += Number(counts.totalQuestionCounts) || 0;
      total.platforms += 1;
      return total;
    }, { solved: 0, platforms: 0 });

    res.setHeader("Cache-Control", "public, s-maxage=900, stale-while-revalidate=300");
    return sendJson(res, 200, {
      solved: stats.solved,
      platforms: stats.platforms,
      activity: extractActivity(payload),
      activityError: "Codolio did not include dated activity in its profile response.",
    });
  } catch {
    return sendJson(res, 503, { error: "Could not reach Codolio. Try again later." });
  }
}
