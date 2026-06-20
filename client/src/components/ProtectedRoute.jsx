import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, restoreSession, hydrateUser } = useAuth();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
  let mounted = true;

  const init = async () => {
    const restored = await restoreSession();

    if (restored) {
      await hydrateUser();
    }

    if (mounted) {
      setChecking(false);
    }
  };

  init();

  return () => {
    mounted = false;
  };
}, []);

  if (checking) return <div className="page page-center subtle">Restoring secure session...</div>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
}
