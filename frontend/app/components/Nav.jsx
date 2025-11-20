"use client";

import Link from "next/link";

export default function Nav() {
  return (
    <nav style={{padding:12, borderBottom:"1px solid #e5e7eb"}}>
      <Link href="/" style={{marginRight:16}}>Home</Link>
      <Link href="/register" style={{marginRight:16}}>Register</Link>
      <Link href="/login" style={{marginRight:16}}>Login</Link>
      <Link href="/dashboard">Dashboard</Link>
    </nav>
  );
}
