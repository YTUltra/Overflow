function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
  };
}

export default {
  async fetch(request, env) {
    const allowedOrigin = env.ALLOWED_ORIGIN || "*";
    const headers = corsHeaders(allowedOrigin);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers });
    }

    if (request.method !== "GET") {
      return new Response("Method not allowed", { status: 405, headers });
    }

    const requestUrl = new URL(request.url);
    if (requestUrl.pathname !== "/profile") {
      return new Response("Not found", { status: 404, headers });
    }

    const profilePath = requestUrl.searchParams.get("path") || "";
    const isNumericProfile = /^profiles\/\d{17}$/.test(profilePath);
    const isVanityProfile = /^id\/[A-Za-z0-9_-]{1,64}$/.test(profilePath);
    if (!isNumericProfile && !isVanityProfile) {
      return new Response("Invalid Steam profile", { status: 400, headers });
    }

    try {
      const upstream = await fetch(`https://steamcommunity.com/${profilePath}/?xml=1`, {
        headers: { Accept: "application/xml, text/xml" },
        cf: { cacheTtl: 300, cacheEverything: true },
      });

      if (!upstream.ok) {
        return new Response("Steam profile lookup failed", {
          status: upstream.status,
          headers,
        });
      }

      headers["Content-Type"] = "application/xml; charset=utf-8";
      headers["Cache-Control"] = "public, max-age=300";
      return new Response(await upstream.text(), { status: 200, headers });
    } catch {
      return new Response("Steam profile lookup failed", { status: 502, headers });
    }
  },
};
