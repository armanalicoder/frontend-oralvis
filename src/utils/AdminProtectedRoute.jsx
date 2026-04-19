import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function AdminProtectedRoute({ children }) {
  const [auth, setAuth] = useState(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_BASE_URL}/api/auth/admin`, {
          method: "GET",
          credentials: "include", // to send cookie
        });
        if (res.ok) {
          setAuth(true);
        } else {
          setAuth(false);
        }
      } catch {
        setAuth(false);
      }
    };
    checkAuth();
  }, []);

  if (auth === null) return <p>Loading...</p>; // Until its verifying.

  return auth ? children : <Navigate to="/" replace />;
}
