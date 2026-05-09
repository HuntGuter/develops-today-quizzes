import type { Metadata } from "next";

import { SiteHeader } from "@/components/site-header";
import { Providers } from "@/store/providers";

import "./globals.css";

export const metadata: Metadata = {
  title: "Quiz Builder",
  description: "Full-stack quiz builder test assessment",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <SiteHeader />

          <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
