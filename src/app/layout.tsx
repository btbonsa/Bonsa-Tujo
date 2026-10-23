import type { Metadata , Viewport } from "next";
import "./globals.css";
import ThemeToggle from "../components/theme-toggle";

export const metadata: Metadata = {
  title: {
    default: "Bonsa Tujo | Full stack Developer",
    template: "%as | Bonsa Tujo"
  },
  description:
    "Explore the portfolio of a full-stack software engineer building modern web applications and digital experiences.",
  applicationName: "Developer Portfolio",
  openGraph: {
    title: "Bonsa Tujo | Full-Stack Software Engineer",
    description:
      "A portfolio showcasing software engineering projects, skills, and experience.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};
export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `(() => { try { const saved = localStorage.getItem("portfolio-theme"); const theme = saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"); document.documentElement.dataset.theme = theme; } catch {} })();` }} />
      </head>
      <body className="min-h-full flex flex-col"><ThemeToggle />{children}</body>
    </html>
  );
}
