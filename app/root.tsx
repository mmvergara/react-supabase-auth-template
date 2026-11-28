import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import type { Route } from "./+types/root";
import { SessionProvider } from "./context/SessionProvider";
import LoadingPage from "./components/LoadingPage";
import { SITE_NAME } from "./seo";
import "./app.css";

export const links: Route.LinksFunction = () => [
  { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
  { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
];

// Fallback for routes that don't export their own meta. Child route meta
// replaces this entirely, so each public route sets its full tag list.
export function meta() {
  return [{ title: SITE_NAME }];
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#1c1c1c" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

// Pre-rendered into index.html and shown until the app hydrates
export function HydrateFallback() {
  return <LoadingPage />;
}

export default function App() {
  return (
    <SessionProvider>
      <Outlet />
    </SessionProvider>
  );
}
