import "./globals.css";

export const metadata = {
  title: { default: "Template Gallery", template: "%s | Template Gallery" },
  description: "Premium homepage templates: corporate, tech, creative and luxury.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="sticky top-0 z-50 bg-neutral-950/90 backdrop-blur border-b border-white/10">
          <div className="mx-auto max-w-6xl px-4 h-14 flex items-center justify-between">
            <a href="/" className="font-semibold">Template Gallery</a>
            <nav className="hidden md:flex gap-6">
              <a className="nav-link" href="/projects">All Templates</a>
              <a className="nav-link" href="/live/web1">Corporate</a>
              <a className="nav-link" href="/live/web2">Tech</a>
              <a className="nav-link" href="/live/web3">Creative</a>
              <a className="nav-link" href="/live/web4">Luxury</a>
            </nav>
          </div>
        </header>
        <main className="min-h-[calc(100vh-3.5rem)]">{children}</main>
        <footer className="border-t border-white/10">
          <div className="mx-auto max-w-6xl px-4 py-6 text-sm flex items-center justify-between">
            <span>© {new Date().getFullYear()} Template Gallery</span>
            <nav className="flex gap-4">
              <a href="/projects" className="footer-link">All Templates</a>
              <a href="https://www.linkedin.com/company/ovidiuit/" target="_blank" rel="noopener noreferrer" className="footer-link">LinkedIn</a>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
