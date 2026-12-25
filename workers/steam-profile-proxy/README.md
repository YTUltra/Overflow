# Steam profile proxy for GitHub Pages

This Cloudflare Worker proxies only Steam Community profile XML lookups used by the site. It does not need a Steam API key.

1. Install Node.js and Wrangler (`npm install --global wrangler`).
2. From this directory, run `wrangler login` and then `wrangler deploy`.
3. Copy the Worker URL shown after deployment (it ends in `.workers.dev`).
4. In the website project, create `.env.production.local` with:

   ```env
   VITE_STEAM_PROFILE_PROXY_URL=https://YOUR-WORKER.YOUR-SUBDOMAIN.workers.dev
   ```

5. Replace `ALLOWED_ORIGIN = "*"` in `wrangler.toml` with your exact Pages origin, such as `https://YOUR-USERNAME.github.io`, then deploy the Worker again.
6. Rebuild and redeploy the site. Keep `.env.production.local` out of Git; the value is a public URL, not a secret.

For local Vite development, leave the variable unset to use the existing `/steam-api` development proxy.
