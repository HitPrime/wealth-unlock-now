export const config = { runtime: "edge" };

const UPSTASH_URL = process.env.UPSTASH_REDIS_REST_URL!;
const UPSTASH_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN!;

async function getHash(key: string): Promise<Record<string, number>> {
  try {
    const res = await fetch(`${UPSTASH_URL}/hgetall/${key}`, {
      headers: { Authorization: `Bearer ${UPSTASH_TOKEN}` },
    });
    const data = await res.json();
    const entries: Record<string, number> = {};
    if (Array.isArray(data.result)) {
      for (let i = 0; i < data.result.length; i += 2) {
        entries[data.result[i]] = parseInt(data.result[i + 1], 10);
      }
    }
    return entries;
  } catch {
    return {};
  }
}

// Admin-only: same signed "admin_token" cookie that /api/admin-login sets and
// /api/admin-verify checks (HMAC-SHA256 of "admin:<timestamp>", valid 24 hours).
async function isAdmin(req: Request): Promise<boolean> {
  const secret = process.env.ADMIN_SECRET || process.env.ADMIN_PASSWORD || "";
  if (!secret) return false;
  const match = (req.headers.get("cookie") ?? "").match(/(?:^|;\s*)admin_token=([^;]+)/);
  const token = match?.[1] ?? "";
  const lastDot = token.lastIndexOf(".");
  if (lastDot === -1) return false;
  const payload = token.slice(0, lastDot);
  const hex = token.slice(lastDot + 1);
  const ts = parseInt(payload.split(":")[1] ?? "0", 10);
  if (!payload.startsWith("admin:") || !(Date.now() - ts <= 1000 * 60 * 60 * 24)) return false;
  try {
    const key = await crypto.subtle.importKey(
      "raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"],
    );
    const sig = new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload)));
    const expected = Array.from(sig).map((b) => b.toString(16).padStart(2, "0")).join("");
    if (expected.length !== hex.length) return false;
    let diff = 0; // constant-time compare
    for (let i = 0; i < expected.length; i++) diff |= expected.charCodeAt(i) ^ hex.charCodeAt(i);
    return diff === 0;
  } catch {
    return false;
  }
}

export default async function handler(req: Request) {
  // Business numbers (clicks, views, countries, funnel): only for a logged-in admin.
  if (!(await isAdmin(req))) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
    });
  }

  const [
    breakoutClicks, kleinClicks, kastClicks,
    breakoutViews, kleinViews, kastViews,
    breakoutCountries, kleinCountries, kastCountries,
    reviewsClicks, reviewsViews, reviewsCountries,
    reviewsVideoPlays, reviewsCodeCopies, reviewsPlaysByVideo,
    homeViews, homeCtaClicks, homeCtaByPlace, homeFormStarts, homeSoundOn, homeVideoComplete,
    homeScroll,
    unlockViews, unlockStep1, unlockStep2, unlockAnswered,
  ] = await Promise.all([
    getHash("clicks:breakout"),
    getHash("clicks:klein"),
    getHash("clicks:kast"),
    getHash("views:breakout"),
    getHash("views:klein"),
    getHash("views:kast"),
    getHash("countries:breakout"),
    getHash("countries:klein"),
    getHash("countries:kast"),
    // Organic /breakout-prop-reviews page (counter key "breakout-reviews")
    getHash("clicks:breakout-reviews"),
    getHash("views:breakout-reviews"),
    getHash("countries:breakout-reviews"),
    // On-page events from api/event.ts
    getHash("events:breakout-reviews:video_play"),
    getHash("events:breakout-reviews:code_copy"),
    getHash("videoplays:breakout-reviews"),
    // Homepage funnel (api/pageview.ts + api/event.ts)
    getHash("views:home"),
    getHash("events:home:cta_click"),
    getHash("ctaclicks:home"),
    getHash("events:home:form_start"),
    getHash("events:home:sound_on"),
    getHash("events:home:video_complete"),
    getHash("scroll:home"),
    // /unlock form drop-off
    getHash("views:unlock"),
    getHash("events:unlock:step1_done"),
    getHash("events:unlock:step2_done"),
    getHash("answered:unlock"),
  ]);

  return new Response(
    JSON.stringify({
      clicks: { breakout: breakoutClicks, klein: kleinClicks, kast: kastClicks, breakoutReviews: reviewsClicks },
      views: {
        breakout: breakoutViews, klein: kleinViews, kast: kastViews, breakoutReviews: reviewsViews,
        home: homeViews, unlock: unlockViews,
      },
      countries: { breakout: breakoutCountries, klein: kleinCountries, kast: kastCountries, breakoutReviews: reviewsCountries },
      events: {
        breakoutReviews: {
          videoPlays: reviewsVideoPlays,
          codeCopies: reviewsCodeCopies,
          playsByVideo: reviewsPlaysByVideo,
        },
        home: {
          ctaClicks: homeCtaClicks,
          ctaByPlace: homeCtaByPlace,
          formStarts: homeFormStarts,
          soundOn: homeSoundOn,
          videoComplete: homeVideoComplete,
          scroll: homeScroll,
        },
        unlock: {
          step1: unlockStep1,
          step2: unlockStep2,
          answered: unlockAnswered,
        },
      },
    }),
    {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store",
      },
    }
  );
}
