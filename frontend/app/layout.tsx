import type { Metadata } from "next";
import "./globals.css";
import Nav from "./components/Nav.jsx";

export const metadata: Metadata = {
  title: "Frontend Task",
  description: "User Auth + Dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main>{children}</main>
      </body>
    </html>
  );
}

