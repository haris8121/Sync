import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Realtime Coaching Feed",
  description: "Simple fullstack realtime coaching feed application",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="page-shell">
          <header className="topbar">
            <div>
              <p className="eyebrow">Syncup Assessment</p>
              <h1>Realtime Coaching Feed</h1>
            </div>
            <nav className="nav-links">
              <Link href="/">Home</Link>
              <Link href="/admin">Admin</Link>
            </nav>
          </header>
          <main>{children}</main>
        </div>
      </body>
    </html>
  );
}
