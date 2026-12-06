const CODOLIO_API = "https://api.codolio.com/user";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const token = process.env.CODOLIO_TOKEN;
  if (!token) {
    return res.status(503).json({ error: "Codolio stats are not configured yet." });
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
      return res.status(response.status === 401 || response.status === 403 ? 502 : 503)
        .json({ error: "Codolio could not return profile stats. Check the token and try again." });
    }

    const payload = await response.json();
    const platforms = payload?.data?.platformProfiles?.platformProfiles;
    if (!Array.isArray(platforms)) {
      return res.status(502).json({ error: "Codolio returned an unexpected stats format." });
    }

    const stats = platforms.reduce((total, item) => {
      const counts = item?.totalQuestionStats;
      if (!counts) return total;
      total.solved += Number(counts.totalQuestionCounts) || 0;
      total.platforms += 1;
      return total;
    }, { solved: 0, platforms: 0 });

    res.setHeader("Cache-Control", "public, s-maxage=900, stale-while-revalidate=300");
    return res.status(200).json({ solved: stats.solved, platforms: stats.platforms });
  } catch {
    return res.status(503).json({ error: "Could not reach Codolio. Try again later." });
  }
}
