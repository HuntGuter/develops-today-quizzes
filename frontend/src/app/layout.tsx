import type { Metadata } from "next";
import Link from "next/link";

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
          <header className="border-b bg-background">
            <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
              <Link href="/" className="text-xl font-bold">
                Quiz Builder
              </Link>

              <div className="flex items-center gap-4">
                <Link href="/quizzes" className="text-sm hover:underline">
                  Quizzes
                </Link>
                <Link href="/create" className="text-sm hover:underline">
                  Create
                </Link>
              </div>
            </nav>
          </header>

          <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
