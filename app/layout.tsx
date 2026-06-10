import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const bodyFont = DM_Sans({ subsets: ["latin"], variable: "--font-body" });
const headingFont = Space_Grotesk({ subsets: ["latin"], variable: "--font-heading" });

export const metadata: Metadata = {
  title: {
    default: "Buzora by Fallix",
    template: "%s | Buzora",
  },
  description: "A next-generation startup ecosystem platform by Fallix.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"),
  openGraph: {
    title: "Buzora by Fallix",
    description: "Build your startup. Find your team. Change the world.",
    siteName: "Buzora",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Buzora by Fallix",
    description: "Build your startup. Find your team. Change the world.",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${bodyFont.variable} ${headingFont.variable} min-h-screen bg-background font-sans`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
