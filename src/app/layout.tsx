import type { Metadata, Viewport } from "next";
import "./globals.css";
import ThemeToggle from "../components/theme-toggle";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const DESCRIPTION =
  "Full-stack developer building modern web applications. Selected projects, skills and experience.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Bonsa Tujo | Full-Stack Developer",
    template: "%s | Bonsa Tujo",
  },
  description: DESCRIPTION,
  applicationName: "Bonsa Tujo",
  authors: [{ name: "Bonsa Tujo" }],
  openGraph: {
    title: "Bonsa Tujo | Full-Stack Developer",
    description: DESCRIPTION,
    type: "website",
    siteName: "Bonsa Tujo",
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#101010",
  colorScheme: "dark",
};

// Runs before first paint so the saved theme never flashes
const themeScript = `(() => { try {
  const saved = localStorage.getItem("theme");
  const theme = saved === "light" || saved === "dark"
    ? saved
    : "dark";
  document.documentElement.dataset.theme = theme;
} catch {} })();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 rounded-md bg-[var(--button)] px-4 py-2 text-[var(--background)]"
        >
          Skip to content
        </a>
        <ThemeToggle />
        <main id="main" className="flex-1">
          {children}
        </main>
      </body>
    </html>
  );
}