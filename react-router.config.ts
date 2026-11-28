import type { Config } from "@react-router/dev/config";

export default {
  // SPA mode: Supabase keeps the session in the browser, so there is no
  // runtime server.
  ssr: false,

  // Public pages are rendered to static HTML at build time so search engines
  // and link previews get real content without running JavaScript. Add any
  // new public page here. Pages behind the login are not pre-rendered; they
  // are served from __spa-fallback.html (see the rewrites in vercel.json).
  // The postbuild script copies that fallback to 404.html so unknown URLs
  // answer with a real 404 status.
  prerender: ["/", "/auth/sign-in", "/auth/sign-up"],
} satisfies Config;
