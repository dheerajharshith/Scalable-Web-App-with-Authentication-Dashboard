"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Nav() {
  const [token, setToken] = useState(null);
  const router = useRouter();

  useEffect(() => {
    // read token from localStorage (if present)
    try {
      const t = localStorage.getItem("token");
      setToken(t);
    } catch (e) {
      setToken(null);
    }
  }, []);

  const handleLogout = () => {
    try {
      localStorage.removeItem("token");
    } catch (e) {}
    setToken(null);
    // go to login page
    router.push("/login");
  };

  return (
    <nav style={{ padding: 12, borderBottom: "1px solid #e5e7eb", marginBottom: 24 }}>
      <div style={{ display: "flex", gap: 16, alignItems: "center", maxWidth: 1100, margin: "0 auto" }}>
        <Link href="/">
          <a style={{ fontWeight: 700, fontSize: 18 }}>MyApp</a>
        </Link>

        <Link href="/register"><a>Register</a></Link>
        <Link href="/login"><a>Login</a></Link>

        {/* show dashboard only when logged in */}
        {token && (
          <>
            <Link href="/dashboard"><a>Dashboard</a></Link>
            <button onClick={handleLogout} style={{ marginLeft: "auto", padding: "6px 10px", borderRadius: 6, border: "none", background: "#ef4444", color: "white" }}>
              Logout
            </button>
          </>
        )}

        {!token && (
          <div style={{ marginLeft: "auto", color: "#6b7280" }}>
            Not signed in
          </div>
        )}
      </div>
    </nav>
  );
}