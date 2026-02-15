import { Navigate, useLocation } from "react-router-dom";

function isLoggedIn() {
  return localStorage.getItem("isLoggedIn") === "true";
}

export default function ProtectedRoute({ children }) {
  const location = useLocation();
  if (!isLoggedIn()) {
    const redirect = encodeURIComponent(location.pathname);
    return <Navigate to={`/login?redirect=${redirect}`} replace />;
  }
  return children;
}
