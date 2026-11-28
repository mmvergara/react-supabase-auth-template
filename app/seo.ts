import type { MetaDescriptor } from "react-router";

// Public origin of the deployed app, used for canonical URLs, Open Graph and
// structured data. If you deploy your own copy, change this and the URLs in
// public/robots.txt, public/sitemap.xml and public/llms.txt.
export const SITE_URL = "https://react-supabase-auth-template.vercel.app";
export const SITE_NAME = "React Supabase Auth Template";
export const REPO_URL = "https://github.com/mmvergara/react-supabase-auth-template";
export const AUTHOR = { name: "Mark Matthew Vergara", url: "https://github.com/mmvergara" };
export const OG_IMAGE = {
  url: `${SITE_URL}/og-image.png`,
  width: "1200",
  height: "630",
  alt: "React Supabase Auth Template: email sign-in, protected routes and a useSession hook for React Router v8",
};

type SeoInput = {
  title: string;
  description: string;
  path: string;
  /** Keep the page out of search results (auth-only, utility and error pages). */
  noindex?: boolean;
};

export function seo({ title, description, path, noindex }: SeoInput): MetaDescriptor[] {
  const url = `${SITE_URL}${path}`;
  return [
    { title },
    { name: "description", content: description },
    { name: "robots", content: noindex ? "noindex, follow" : "index, follow, max-image-preview:large" },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:locale", content: "en_US" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: OG_IMAGE.url },
    { property: "og:image:width", content: OG_IMAGE.width },
    { property: "og:image:height", content: OG_IMAGE.height },
    { property: "og:image:alt", content: OG_IMAGE.alt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: OG_IMAGE.url },
    { name: "twitter:image:alt", content: OG_IMAGE.alt },
  ];
}
