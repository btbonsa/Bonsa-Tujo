import type { Metadata , Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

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
  themeColor: "#f8f7fb",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
