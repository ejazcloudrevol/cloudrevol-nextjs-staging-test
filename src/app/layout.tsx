import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CloudRevol Next.js staging",
  description: "A minimal staging deployment health page.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
