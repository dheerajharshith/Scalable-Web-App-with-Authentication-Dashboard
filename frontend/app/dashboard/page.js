"use client";

import { useEffect, useState } from "react";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setMsg("No token found — please login.");
      return;
    }

    fetch("http://localhost:5000/api/profile", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,   // ✅ VERY IMPORTANT FIX
      }
    })
      .then(res => res.json())
      .then(data => {
        if (data.error) {
          setMsg(data.error);
        } else {
          setUser(data);
        }
      })
      .catch(() => setMsg("Network error"));
  }, []);

  return (
    <main>
      <h1>Dashboard</h1>
      {msg && <p>{msg}</p>}

      {!user && !msg && <p>Loading...</p>}

      {user && (
        <div>
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>
        </div>
      )}
    </main>
  );
}
