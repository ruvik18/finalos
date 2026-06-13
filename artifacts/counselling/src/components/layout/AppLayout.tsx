import * as React from "react";
import { Link } from "wouter";
import { useTheme } from "next-themes";
import { Footer } from "./Footer";

export function Header() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <nav className="w-full xl:w-auto xl:mx-64 px-6 md:px-16 py-4 flex items-center justify-between z-50 sticky top-0 bg-[#f8f4f0]/85 dark:bg-[#121011]/85 backdrop-blur-md border-b border-[#d1d5db]/50 dark:border-zinc-850/50">
      <Link
        href="/"
        className="flex items-center gap-2 font-sans text-[20px] font-medium text-[#000000] dark:text-white"
        data-testid="link-home"
      >
        <div className="w-6 h-6 bg-black dark:bg-white rounded-full flex items-center justify-center">
          <div className="w-2 h-4 font-bold bg-white dark:bg-black rounded-full transform rotate-45"></div>
        </div>
        CounselIQ
      </Link>
      <div className="hidden lg:flex items-center gap-8">
        {[
          { label: "Colleges", href: "/colleges" },
          { label: "Counsellings", href: "/counsellings" },
          { label: "About", href: "/about" },
          { label: "Contact", href: "/contact" },
        ].map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="text-body-base text-[#352d33] dark:text-[#969696] hover:text-[#000000] dark:hover:text-white transition-colors"
          >
            {item.label}
          </Link>
        ))}
      </div>
      <div className="flex items-center gap-4">
        {mounted ? (
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="hidden md:flex w-10 h-10 rounded-full border border-[#d1d5db] dark:border-zinc-800 items-center justify-center hover:bg-[#f0ede8] dark:hover:bg-zinc-900 transition-colors"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2" />
                <path d="M12 20v2" />
                <path d="m4.93 4.93 1.41 1.41" />
                <path d="m17.66 17.66 1.41 1.41" />
                <path d="M2 12h2" />
                <path d="M20 12h2" />
                <path d="m6.34 17.66-1.41 1.41" />
                <path d="m19.07 4.93-1.41 1.41" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            )}
          </button>
        ) : (
          <div className="hidden md:flex w-10 h-10 rounded-full border border-[#d1d5db] dark:border-zinc-800 items-center justify-center" />
        )}
        <Link
          href="/colleges"
          className="bg-[#000000] dark:bg-white text-[#ffffff] dark:text-black px-6 py-2.5 rounded-sm text-body-base font-medium hover:bg-[#352d33] dark:hover:bg-zinc-200 transition-colors"
          data-testid="button-cta-nav"
        >
          Search Colleges
        </Link>
      </div>
    </nav>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] w-full flex flex-col font-sans overflow-x-hidden bg-[#f8f4f0] dark:bg-[#121011]">
      <Header />
      <main className="flex-1 w-full">{children}</main>
      <Footer />
    </div>
  );
}
