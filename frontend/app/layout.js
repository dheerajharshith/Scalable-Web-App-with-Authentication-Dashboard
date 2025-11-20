import "../styles/globals.css";

export const metadata = {
  title: "Frontend Task",
  description: "Auth app",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50">
        {children}
      </body>
    </html>
  );
}
