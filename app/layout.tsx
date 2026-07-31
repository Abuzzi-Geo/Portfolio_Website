import type { Metadata } from "next";

// Self-hosted fonts (resolved from npm, not fetched from Google's
// servers at build time) — keeps builds reproducible regardless of
// the network the app is built on. Only the weights the type scale
// actually uses are imported.
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { SkipToContent } from "@/components/layout/SkipToContent";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { buildMetadata } from "@/lib/seo";
import { profile } from "@/data/profile";

export const metadata: Metadata = buildMetadata({
  title: `${profile.name} — ${profile.role}`,
  description:
    profile.summary ||
    `Portfolio of ${profile.name}, a ${profile.role.toLowerCase()}.`,
  path: "/",
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider>
          <SkipToContent />
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
