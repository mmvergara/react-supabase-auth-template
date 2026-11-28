import { Link } from "react-router";
import type { Route } from "./+types/not-found";

export const meta: Route.MetaFunction = () => [
  { title: "404 Page Not Found | React Supabase Auth Template" },
  { name: "robots", content: "noindex" },
];

const NotFoundPage: React.FC = () => {
  return (
    <main className="center-page">
      <section className="panel">
        <h1 className="panel-title">404 Page Not Found</h1>
        <Link className="btn" to="/">Go back to Home</Link>
      </section>
    </main>
  );
};

export default NotFoundPage;
