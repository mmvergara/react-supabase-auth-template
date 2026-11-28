<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/logo-dark.svg">
  <img src="public/logo-light.svg" width="96" alt="React Supabase Auth Template logo">
</picture>

# React Supabase Auth Template

**A free, open source React + Supabase authentication starter with protected routes.**<br />
Email sign-up and sign-in, a global `useSession` hook and route guards, built on React Router v8, React 19 and TypeScript.

[![License: MIT](https://img.shields.io/github/license/mmvergara/react-supabase-auth-template?color=3ECF8E)](./LICENSE.MD)
[![Stars](https://img.shields.io/github/stars/mmvergara/react-supabase-auth-template?style=flat&color=3ECF8E)](https://github.com/mmvergara/react-supabase-auth-template/stargazers)
[![Forks](https://img.shields.io/github/forks/mmvergara/react-supabase-auth-template?style=flat&color=3ECF8E)](https://github.com/mmvergara/react-supabase-auth-template/network/members)
[![Last commit](https://img.shields.io/github/last-commit/mmvergara/react-supabase-auth-template?color=3ECF8E)](https://github.com/mmvergara/react-supabase-auth-template/commits/main)

![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![React Router v8](https://img.shields.io/badge/React_Router-v8-CA4245?logo=reactrouter&logoColor=white)
![Supabase Auth](https://img.shields.io/badge/Supabase-Auth-3ECF8E?logo=supabase&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Node.js 26+](https://img.shields.io/badge/Node.js-26%2B-5FA04E?logo=nodedotjs&logoColor=white)

<a href="https://react-supabase-auth-template.vercel.app/"><img src=".github/social-preview.png" width="840" alt="React Supabase Auth Template: email sign-in, protected routes and a useSession hook for React Router v8" /></a>

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fmmvergara%2Freact-supabase-auth-template&env=VITE_SUPABASE_URL,VITE_SUPABASE_ANON_KEY&envDescription=Your%20Supabase%20project%20URL%20and%20anon%20%28public%29%20key%2C%20from%20Project%20Settings%20%3E%20API%20in%20the%20Supabase%20dashboard&envLink=https%3A%2F%2Fsupabase.com%2Fdocs%2Fguides%2Fapi%2Fapi-keys&project-name=react-supabase-auth-template&repository-name=react-supabase-auth-template)

[**Live demo**](https://react-supabase-auth-template.vercel.app/) · [Start a project](#start-a-new-project) · [What's inside](#whats-inside) · [Recipes](#recipes) · [Make it yours](#make-it-yours) · [FAQ](#faq)

</div>

---

## Start a new project

You need **Node.js 26+** and a free [Supabase](https://supabase.com) project.

**1. Get the code.** Pick one:

| Option | How |
| --- | --- |
| **GitHub template** (recommended) | Click **[Use this template](https://github.com/mmvergara/react-supabase-auth-template/generate)** to get a fresh repo with clean history |
| **degit** | `npx degit mmvergara/react-supabase-auth-template my-app` |
| **Clone** | `git clone https://github.com/mmvergara/react-supabase-auth-template.git my-app` |

**2. Add your Supabase keys.** Copy `.env.example` to `.env` and fill it in from **Project Settings → API** in the Supabase dashboard:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

**3. Run it.**

```bash
npm install
npm run dev
```

Create an account on `/auth/sign-up` (confirm the email if your Supabase project requires it), sign in, and `/protected` unlocks.

## What's inside

Small on purpose: every piece of auth lives in one obvious file, so you can read the whole thing in ten minutes and change any of it.

| Piece | File | What it does |
| --- | --- | --- |
| Supabase client | `app/supabase/index.ts` | Creates the client from your env vars |
| Session state | `app/context/SessionProvider.tsx` | Subscribes to `onAuthStateChange` and keeps the session in context |
| `useSession` hook | `app/context/SessionContext.ts` | Returns `{ session, isLoading }` anywhere in the tree |
| Route guard | `app/routes/auth-protected-layout.tsx` | Renders nested routes only for signed-in users |
| Sign-up / sign-in | `app/routes/auth/` | Working email and password forms with loading and error states |
| Routes | `app/routes.ts` | Every route in one file, public and protected |
| SEO | `app/seo.ts` | Meta tags, Open Graph and structured data for public pages |

Also set up: React 19, strict TypeScript, Vite 8, ESLint, pre-rendered public pages, a real `404` status and a ready `vercel.json`.

### How the auth flow works

```mermaid
sequenceDiagram
    actor User
    participant Form as Sign-in form
    participant Supabase as Supabase Auth
    participant Provider as SessionProvider
    participant Guard as Protected layout

    User->>Form: email + password
    Form->>Supabase: signInWithPassword()
    Supabase-->>Provider: onAuthStateChange(session)
    Provider-->>Guard: useSession()
    Guard-->>User: renders the protected page
```

Supabase stores the session in the browser and refreshes the access token on its own. The app only listens for changes, so sign-in, sign-out and token refresh all flow through the same path.

## Recipes

Copy-paste starting points for the things you will do first.

<details open>
<summary><b>Add a protected page</b></summary>

Create `app/routes/dashboard.tsx`, then nest it under the protected layout in `app/routes.ts`:

```ts
layout("routes/auth-protected-layout.tsx", [
  route("protected", "routes/protected.tsx"),
  route("dashboard", "routes/dashboard.tsx"), // signed-in users only
]),
```

On Vercel, also add a rewrite for `/dashboard` to `/__spa-fallback.html` in `vercel.json`, the same way `/protected` is set up.

</details>

<details>
<summary><b>Show the signed-in user</b></summary>

```tsx
import { useSession } from "../context/SessionContext";

export default function Profile() {
  const { session, isLoading } = useSession();
  if (isLoading) return <p>Loading…</p>;
  return <p>Signed in as {session?.user.email}</p>;
}
```

Wait for `isLoading` to be `false` before deciding what to render, so signed-in users never see a flash of signed-out UI.

</details>

<details>
<summary><b>Sign out</b></summary>

```tsx
import supabase from "../supabase";

<button onClick={() => supabase.auth.signOut()}>Sign out</button>
```

`SessionProvider` picks up the change, and protected pages close on their own.

</details>

<details>
<summary><b>Add GitHub or Google sign-in</b></summary>

Enable the provider in the Supabase dashboard under **Authentication → Providers**, then call:

```tsx
supabase.auth.signInWithOAuth({ provider: "github" });
```

Nothing else changes: the session arrives through the same `onAuthStateChange` listener.

</details>

<details>
<summary><b>Redirect signed-out users to sign-in instead of a 404</b></summary>

In `app/routes/auth-protected-layout.tsx`, replace the not-found page with a redirect:

```tsx
import { Navigate, Outlet } from "react-router";

if (!session) return <Navigate to="/auth/sign-in" replace />;
```

</details>

## Make it yours

A checklist for turning the template into your app:

- [ ] Rename the project in `package.json`
- [ ] Set `SITE_URL`, `SITE_NAME` and `AUTHOR` in `app/seo.ts`
- [ ] Update the URLs in `public/robots.txt`, `public/sitemap.xml` and `public/llms.txt`
- [ ] Replace `public/favicon.svg`, `public/logo-*.svg`, `public/apple-touch-icon.png` and `public/og-image.png`
- [ ] Turn on [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security) for every table that holds user data
- [ ] Set your site URL and redirect URLs in Supabase under **Authentication → URL Configuration**
- [ ] Replace the home page with your own

## Scripts and deployment

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Build a static site to `build/client` |
| `npm run preview` | Serve the production build locally |
| `npm run typecheck` | Generate route types and run TypeScript |
| `npm run lint` | Run ESLint |

The build is a static site, so it runs on any static host. On **Vercel**, click **Deploy with Vercel** at the top of this README, or import the repo and add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as environment variables; `vercel.json` already handles rewrites, security headers and asset caching.

Public pages are listed in the `prerender` array in `react-router.config.ts` and ship as real HTML. Pages behind the login render in the browser once the session is known.

## FAQ

<details>
<summary><b>How do I add Supabase authentication to a React app?</b></summary>

Start a project from this template, put your Supabase URL and anon key in `.env`, and run `npm run dev`. Sign-up, sign-in, sign-out, session handling and protected routes already work against your own Supabase project.

</details>

<details>
<summary><b>How do protected routes work with React Router and Supabase?</b></summary>

A layout route reads the session from `useSession` and only renders its child routes when a user is signed in. Any route nested under it in `app/routes.ts` is protected.

</details>

<details>
<summary><b>Are client-side protected routes enough to secure my data?</b></summary>

No. A route guard only decides what the browser shows. Protect the data itself with Row Level Security policies in Supabase, so requests without a valid session cannot read or change rows.

</details>

<details>
<summary><b>Why SPA mode instead of server-side rendering?</b></summary>

Supabase keeps the session in the browser, so there is no server to host or maintain. Public pages are still pre-rendered to static HTML at build time for search engines and link previews.

</details>

<details>
<summary><b>Can I use it in commercial projects?</b></summary>

Yes. It is MIT licensed: use it, change it and ship it in personal or commercial projects.

</details>

## Same template, other stacks

| Template | Stack |
| --- | --- |
| [React shadcn Supabase Auth Template](https://github.com/mmvergara/react-supabase-shadcn-auth-template) | React, shadcn/ui, Supabase |
| [Next.js shadcn Supabase Auth Starter](https://github.com/mmvergara/nextjs-shadcn-supabase-auth-starter) | Next.js, shadcn/ui, Supabase |
| [Vue Supabase Auth Template](https://github.com/mmvergara/vue-supabase-auth-starter-template) | Vue, Supabase |
| [React Firebase Auth Template](https://github.com/mmvergara/react-firebase-auth-template) | React, Firebase |
| [Next.js MongoDB Prisma Auth Template](https://github.com/mmvergara/nextjs-mongodb-prisma-auth-template) | Next.js, MongoDB, Prisma |
| [Remix Drizzle Auth Template](https://github.com/mmvergara/remix-drizzle-auth-template) | Remix, Drizzle |
| [Golang Postgres Auth Template](https://github.com/mmvergara/golang-postgresql-auth-template) | Go, PostgreSQL |
| [Vue Golang PostgreSQL Auth Template](https://github.com/mmvergara/vue-golang-postgresql-auth-starter-template) | Vue, Go, PostgreSQL |
| [Next.js Discord Bot Template](https://github.com/mmvergara/nextjs-discord-bot-boilerplate) | Next.js, Discord |

## Contributing

Found a bug or want a recipe added? [Open an issue](https://github.com/mmvergara/react-supabase-auth-template/issues) or send a pull request. If the template saved you time, a ⭐ helps other developers find it.

## License

[MIT](./LICENSE.MD) © [Mark Matthew Vergara](https://github.com/mmvergara)
