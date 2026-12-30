import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ADREX AI — Intelligence without limits",
  description: "Your intelligent AI assistant.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}