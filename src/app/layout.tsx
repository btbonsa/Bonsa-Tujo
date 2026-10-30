import type { Metadata, Viewport } from "next";
import { Afacad } from "next/font/google";
import "./globals.css";
import ThemeToggle from "../components/theme-toggle";

const afacad = Afacad({
  variable: "--font-afacad",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  subsets: ["latin"],
});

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
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#101010" },
  ],
  colorScheme: "light dark",
};

// Runs before first paint so the saved theme never flashes
const themeScript = `(() => { try {
  const saved = localStorage.getItem("theme");
  const theme = saved === "light" || saved === "dark"
    ? saved
    : matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  document.documentElement.dataset.theme = theme;
} catch {} })();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${afacad.variable} h-full antialiased`}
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