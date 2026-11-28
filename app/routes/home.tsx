import { Link } from "react-router";
import supabase from "../supabase";
import { useSession } from "../context/SessionContext";
import { AUTHOR, OG_IMAGE, REPO_URL, SITE_NAME, SITE_URL, seo } from "../seo";
import { GithubIcon, Logo, ShieldIcon } from "../components/icons";
import type { Route } from "./+types/home";

const TITLE = "React Supabase Auth Template with Protected Routes";
const DESCRIPTION =
  "Free, open-source React and Supabase auth starter with email sign-up and sign-in, protected routes and a useSession hook, built on React Router v8.";

export const meta: Route.MetaFunction = () => [
  ...seo({ title: TITLE, description: DESCRIPTION, path: "/" }),
  {
    "script:ld+json": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          url: `${SITE_URL}/`,
          name: SITE_NAME,
          description: DESCRIPTION,
          inLanguage: "en",
          publisher: { "@id": `${AUTHOR.url}#person` },
        },
        {
          "@type": "SoftwareSourceCode",
          "@id": `${SITE_URL}/#template`,
          name: SITE_NAME,
          description: DESCRIPTION,
          url: `${SITE_URL}/`,
          codeRepository: REPO_URL,
          programmingLanguage: ["TypeScript", "React"],
          runtimePlatform: "Node.js 26+",
          license: "https://opensource.org/licenses/MIT",
          image: OG_IMAGE.url,
          keywords: [
            "React",
            "Supabase",
            "Supabase Auth",
            "React Router",
            "protected routes",
            "authentication",
            "starter template",
            "TypeScript",
          ],
          author: { "@id": `${AUTHOR.url}#person` },
          isPartOf: { "@id": `${SITE_URL}/#website` },
        },
        {
          "@type": "Person",
          "@id": `${AUTHOR.url}#person`,
          name: AUTHOR.name,
          url: AUTHOR.url,
          sameAs: [AUTHOR.url],
        },
      ],
    },
  },
];

const FEATURES = [
  {
    title: "Email Sign-Up and Sign-In",
    body: (
      <>
        Working forms that call <code translate="no">supabase.auth.signUp</code> and{" "}
        <code translate="no">signInWithPassword</code>, with loading status and error messages.
        Sign-out is one call to <code translate="no">supabase.auth.signOut</code>.
      </>
    ),
  },
  {
    title: "Protected Routes",
    body: "A single layout route guards every page nested under it. Visitors without a session see a not-found page instead of the protected content.",
  },
  {
    title: <>Global <span translate="no">useSession</span> Hook</>,
    body: (
      <>
        The Supabase session object is kept in React context and updated
        through <code translate="no">onAuthStateChange</code>, so any component can read the
        signed-in user.
      </>
    ),
  },
  {
    title: "React Router v8 Framework Mode",
    body: (
      <>
        Routes are declared in one file, <code translate="no">app/routes.ts</code>, with typed route
        modules. The app runs in SPA mode, so there is no server to host or
        maintain.
      </>
    ),
  },
  {
    title: "Pre-Rendered Public Pages",
    body: "The home, sign-in and sign-up pages are rendered to static HTML at build time, so they show content before JavaScript loads and search engines can read the home page without running it.",
  },
  {
    title: "TypeScript, React 19 and Vite",
    body: (
      <>
        Strict TypeScript, React 19, Vite 8 and ESLint come configured. Deploy
        the <code translate="no">build/client</code> folder to Vercel, Netlify, Cloudflare Pages or
        any static host.
      </>
    ),
  },
];

const FAQ = [
  {
    q: "What Is the React Supabase Auth Template?",
    a: (
      <>
        The React Supabase Auth Template is a free, MIT-licensed starter project for adding Supabase authentication to a React app. It includes email and password sign-up and sign-in, sign-out, a <code translate="no">useSession</code> hook that exposes the current Supabase session anywhere in the component tree, and a layout route that protects pages from signed-out visitors. It is built on React Router v8 in framework mode with TypeScript, so you can clone it and start building features instead of wiring up auth.
      </>
    ),
  },
  {
    q: "Is It Free to Use in Commercial Projects?",
    a: "Yes. The template is released under the MIT license, so you can use, modify and ship it in personal or commercial projects. Supabase itself has a free tier that is enough to develop and test authentication.",
  },
  {
    q: "Which Sign-In Methods Does It Support?",
    a: (
      <>
        Email and password work out of the box. Supabase Auth also supports magic links, one-time passwords and OAuth providers such as GitHub and Google. You can add them by calling the matching <code translate="no">supabase.auth</code> method from a button; the session handling in this template stays the same because it listens to <code translate="no">onAuthStateChange</code>.
      </>
    ),
  },
  {
    q: "Are Protected Routes Secure on Their Own?",
    a: "No client-side route guard is a security boundary on its own. The protected layout decides what the browser shows, but your data must be protected in Supabase with Row Level Security policies, so that a request without a valid session cannot read or change rows it should not.",
  },
  {
    q: "Does It Use Server-Side Rendering?",
    a: (
      <>
        No. The app runs in React Router SPA mode (<code translate="no">ssr: false</code>) because Supabase keeps the session in the browser. Public pages are pre-rendered to static HTML at build time, and pages behind the login are rendered in the browser after the session is known.
      </>
    ),
  },
  {
    q: "What Do I Need to Get Started?",
    a: (
      <>
        Node.js 26 or newer and a Supabase project. Copy your project URL and anon key from the Supabase dashboard into a <code translate="no">.env</code> file, run <code translate="no">npm install</code> and <code translate="no">npm run dev</code>, and the sign-up and sign-in pages work against your own project.
      </>
    ),
  },
];

const RELATED = [
  { name: "React shadcn Supabase Auth Template", href: "https://github.com/mmvergara/react-supabase-shadcn-auth-template" },
  { name: "Next.js shadcn Supabase Auth Starter", href: "https://github.com/mmvergara/nextjs-shadcn-supabase-auth-starter" },
  { name: "React Firebase Auth Template", href: "https://github.com/mmvergara/react-firebase-auth-template" },
  { name: "Vue Supabase Auth Starter Template", href: "https://github.com/mmvergara/vue-supabase-auth-starter-template" },
];

const DemoPanel = () => {
  const { session, isLoading } = useSession();
  let status: React.ReactNode = "Checking session…";
  if (!isLoading) {
    status = session ? (
      <>
        Signed in as <span translate="no">{session.user.email}</span>
      </>
    ) : (
      "Not signed in"
    );
  }

  return (
    <aside className="panel demo-panel" aria-label="Live demo">
      <div className="demo-head">
        <p className="demo-label">
          <span className={`status-dot${session ? " is-on" : ""}`} aria-hidden="true" />
          Live demo
        </p>
        <p className="demo-status" aria-live="polite">
          {status}
        </p>
      </div>
      <div className="demo-actions">
      {session ? (
        <button className="btn" type="button" onClick={() => supabase.auth.signOut()}>
          Sign Out
        </button>
      ) : (
        <>
          <Link className="btn" to="/auth/sign-in" prefetch="intent">
            Sign In
          </Link>
          <Link className="btn btn-ghost" to="/auth/sign-up" prefetch="intent">
            Create a Test Account
          </Link>
        </>
      )}
      <Link className="btn btn-ghost" to="/protected" prefetch="intent">
        Open the Protected Page <ShieldIcon />
      </Link>
      </div>
      <p className="demo-note">
        The protected page only renders for signed-in users. Sign in and try
        it again.
      </p>
    </aside>
  );
};

const HomePage = () => {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to Content
      </a>
      <header className="site-header">
        <nav className="site-nav" aria-label="Main">
          <Link to="/" className="brand">
            <Logo size={26} />
            <span translate="no">{SITE_NAME}</span>
          </Link>
          <ul>
            <li><a href="#features">Features</a></li>
            <li><a href="#quick-start">Quick Start</a></li>
            <li><a href="#faq">FAQ</a></li>
            <li>
              <a href={REPO_URL} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </li>
          </ul>
        </nav>
      </header>

      <main className="home" id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <h1 id="hero-title" translate="no">React Supabase Auth Template</h1>
            <p className="lead">
              A free starter for adding Supabase authentication to a React
              app. It ships email sign-up and sign-in, protected routes and a
              global <code translate="no">useSession</code> hook, built on React Router v8,
              React 19 and TypeScript. Clone it, add your Supabase keys and
              start building features instead of wiring up auth.
            </p>
            <div className="hero-actions">
              <a
                className="btn"
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GithubIcon /> Get the Code on GitHub
              </a>
              <a className="btn btn-ghost" href="#quick-start">
                Read the Quick Start
              </a>
            </div>
            <p className="hero-meta">Open-source starter · MIT license</p>
          </div>
          <DemoPanel />
        </section>

        <div className="doc-group">
          <section className="doc-section" id="features" aria-labelledby="features-title">
            <div className="doc-head">
              <h2 id="features-title">What’s Included in the Template</h2>
              <p className="section-intro">
                Everything a React app needs for Supabase login, with no UI
                library or extra state manager to learn.
              </p>
            </div>
            <div className="doc-body">
              <ul className="feature-grid">
                {FEATURES.map((f, i) => (
                  <li key={i} className="feature">
                    <h3>{f.title}</h3>
                    <p>{f.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="doc-section" id="how-it-works" aria-labelledby="how-title">
            <div className="doc-head">
              <h2 id="how-title">How the Authentication Flow Works</h2>
            </div>
            <div className="doc-body">
              <ol className="steps">
                <li>
                  <strong>A user signs up or signs in.</strong> The form calls
                  Supabase Auth with the email and password. Supabase stores the
                  session in the browser and refreshes its access token for you.
                </li>
                <li>
                  <strong>The session reaches React.</strong>{" "}
                  <code translate="no">SessionProvider</code> subscribes to{" "}
                  <code translate="no">supabase.auth.onAuthStateChange</code> and puts the
                  current session in context.
                </li>
                <li>
                  <strong>Components read it.</strong> Any component calls{" "}
                  <code translate="no">useSession()</code> to get the session and the signed-in
                  user’s email or id.
                </li>
                <li>
                  <strong>Routes are guarded.</strong> Pages nested under{" "}
                  <code translate="no">auth-protected-layout.tsx</code> render only when a session
                  exists. Signed-out visitors see a not-found page.
                </li>
              </ol>
            </div>
          </section>
        </div>

        <div className="doc-group">
          <section className="doc-section" id="quick-start" aria-labelledby="quick-start-title">
            <div className="doc-head">
              <h2 id="quick-start-title">
                Quick Start: Run It Locally in a Few Minutes
              </h2>
            </div>
            <div className="doc-body">
              <p>
                You need Node.js 26 or newer and a free Supabase project. Find
                your project URL and anon key in the Supabase dashboard under
                Project Settings → API.
              </p>
              <pre translate="no">
                <code translate="no">{`git clone ${REPO_URL}.git
cd react-supabase-auth-template
npm install

# .env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key

npm run dev`}</code>
              </pre>
              <p>
                Run <code translate="no">npm run build</code> to produce a static site in{" "}
                <code translate="no">build/client</code>. The repository includes a{" "}
                <code translate="no">vercel.json</code>, so importing it into Vercel works without
                extra settings.
              </p>
            </div>
          </section>

          <section className="doc-section" id="protect-a-route" aria-labelledby="protect-title">
            <div className="doc-head">
              <h2 id="protect-title">How to Add a Protected Route</h2>
            </div>
            <div className="doc-body">
              <p>
                Create a route module in <code translate="no">app/routes/</code>, then nest it
                under the protected layout in <code translate="no">app/routes.ts</code>. Every
                route inside that layout requires a signed-in user.
              </p>
              <pre translate="no">
                <code translate="no">{`// app/routes.ts
layout("routes/auth-protected-layout.tsx", [
  route("protected", "routes/protected.tsx"),
  route("dashboard", "routes/dashboard.tsx"), // new protected page
]),`}</code>
              </pre>
            </div>
          </section>

          <section className="doc-section" id="use-session" aria-labelledby="use-session-title">
            <div className="doc-head">
              <h2 id="use-session-title">Read the Current User with{" "}
                <span translate="no">useSession</span></h2>
            </div>
            <div className="doc-body">
              <p>
                <code translate="no">useSession</code> returns the Supabase session and an{" "}
                <code translate="no">isLoading</code> flag that stays true until Supabase reports
                the initial auth state. Use the flag to avoid flashing signed-out
                UI to a user who is already signed in.
              </p>
              <pre translate="no">
                <code translate="no">{`import { useSession } from "../context/SessionContext";

export default function Profile() {
  const { session, isLoading } = useSession();
  if (isLoading) return <p>Loading…</p>;
  return <p>Signed in as {session?.user.email}</p>;
}`}</code>
              </pre>
            </div>
          </section>

          <section className="doc-section" id="structure" aria-labelledby="structure-title">
            <div className="doc-head">
              <h2 id="structure-title">Project Structure</h2>
            </div>
            <div className="doc-body">
              <dl className="structure">
                <dt><code translate="no">app/routes.ts</code></dt>
                <dd>Declares every route, including the protected layout.</dd>
                <dt><code translate="no">app/routes/auth-protected-layout.tsx</code></dt>
                <dd>Guards the routes nested under it.</dd>
                <dt><code translate="no">app/context/SessionContext.ts</code></dt>
                <dd>Defines the <code translate="no">useSession</code> hook.</dd>
                <dt><code translate="no">app/context/SessionProvider.tsx</code></dt>
                <dd>Listens to Supabase auth changes and provides the session.</dd>
                <dt><code translate="no">app/supabase/index.ts</code></dt>
                <dd>Creates the Supabase client from your environment variables.</dd>
                <dt><code translate="no">app/root.tsx</code></dt>
                <dd>The HTML document, where you add providers and wrappers.</dd>
              </dl>
            </div>
          </section>
        </div>

        <div className="doc-group">
          <section className="doc-section" id="faq" aria-labelledby="faq-title">
            <div className="doc-head">
              <h2 id="faq-title">Frequently Asked Questions</h2>
            </div>
            <div className="doc-body">
              <div className="faq">
                {FAQ.map((item) => (
                  <article key={item.q}>
                    <h3>{item.q}</h3>
                    <p>{item.a}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="doc-section" id="more-templates" aria-labelledby="more-title">
            <div className="doc-head">
              <h2 id="more-title">More Auth Starter Templates</h2>
            </div>
            <div className="doc-body">
              <p>
                Prefer a different stack? The same author maintains these related
                starters.
              </p>
              <ul className="related">
                {RELATED.map((r) => (
                  <li key={r.href}>
                    <a href={r.href} target="_blank" rel="noopener noreferrer">
                      {r.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </main>

      <footer className="site-footer">
        <p>
          Built by{" "}
          <a href={AUTHOR.url} target="_blank" rel="noopener noreferrer">
            {AUTHOR.name}
          </a>
          . Released under the MIT license.{" "}
          <a href={REPO_URL} target="_blank" rel="noopener noreferrer">
            Star the repository on GitHub
          </a>
          .
        </p>
      </footer>
    </>
  );
};

export default HomePage;
