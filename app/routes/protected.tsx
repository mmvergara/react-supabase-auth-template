import { Link } from "react-router";
import { useSession } from "../context/SessionContext";
import { seo } from "../seo";
import { ArrowLeftIcon } from "../components/icons";
import type { Route } from "./+types/protected";

export const meta: Route.MetaFunction = () =>
  seo({
    title: "Protected Page | React Supabase Auth Template",
    description: "A page that only renders for signed-in users.",
    path: "/protected",
    noindex: true,
  });

const ProtectedPage = () => {
  const { session } = useSession();
  return (
    <main className="center-page">
      <Link className="back-link" to="/">
        <ArrowLeftIcon /> Home
      </Link>
      <section className="panel">
        <h1 className="panel-title">This is a Protected Page</h1>
        <p>Current User : {session?.user.email || "None"}</p>
      </section>
    </main>
  );
};

export default ProtectedPage;
