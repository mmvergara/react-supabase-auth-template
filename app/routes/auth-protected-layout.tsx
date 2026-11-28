import { Outlet } from "react-router";
import NotFoundPage from "./not-found";
import LoadingPage from "../components/LoadingPage";
import { useSession } from "../context/SessionContext";

const AuthProtectedRoute = () => {
  const { session, isLoading } = useSession();
  if (isLoading) return <LoadingPage />;
  if (!session) {
    // or you can redirect to a different page and show a message
    return <NotFoundPage />;
  }
  return <Outlet />;
};

export default AuthProtectedRoute;
