const allowedOrigin = Deno.env.get('ALLOWED_ORIGIN') || '*';

const corsHeaders = {
    'Access-Control-Allow-Origin': allowedOrigin,
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, apikey, authorization',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
};

Deno.serve(async (request) => {
    if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (request.method !== 'GET') {
        return new Response('Method not allowed', { status: 405, headers: corsHeaders });
    }

    const requestUrl = new URL(request.url);
    const profilePath = requestUrl.searchParams.get('path') || '';
    const isNumericProfile = /^profiles\/\d{17}$/.test(profilePath);
    const isVanityProfile = /^id\/[A-Za-z0-9_-]{1,64}$/.test(profilePath);

    if (!isNumericProfile && !isVanityProfile) {
        return new Response('Invalid Steam profile', { status: 400, headers: corsHeaders });
    }

    try {
        const steamResponse = await fetch(`https://steamcommunity.com/${profilePath}/?xml=1`, {
            headers: { Accept: 'application/xml, text/xml' },
        });

        if (!steamResponse.ok) {
            return new Response('Steam profile lookup failed', {
                status: steamResponse.status,
                headers: corsHeaders,
            });
        }

        return new Response(await steamResponse.text(), {
            status: 200,
            headers: {
                ...corsHeaders,
                'Content-Type': 'application/xml; charset=utf-8',
                'Cache-Control': 'public, max-age=300',
            },
        });
    } catch {
        return new Response('Steam profile lookup failed', { status: 502, headers: corsHeaders });
    }
});
