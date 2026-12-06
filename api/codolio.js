const CODOLIO_API = "https://api.codolio.com/user";

function sendJson(res, statusCode, body) {
  if (typeof res.status === "function") return res.status(statusCode).json(body);
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(body));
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
    return sendJson(res, 200, { solved: stats.solved, platforms: stats.platforms });
  } catch {
    return sendJson(res, 503, { error: "Could not reach Codolio. Try again later." });
  }
}
