import type { Metadata } from "next";
import { Fraunces, Hanken_Grotesk, IBM_Plex_Mono } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";

import { TRPCProvider } from "@/trpc/client";
import { Toaster } from "@/components/ui/sonner";

import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gate 35 — 35mm Screening Room",
  description:
    "Independent video screenings and Gate 35 Studio — warm cinema streaming, curated reels, and creator tools.",
  icons: {
    icon: "/logo.svg",
  },
};

const clerkAppearance = {
  variables: {
    colorPrimary: "#E85D2A",
    colorTextOnPrimaryBackground: "#11100E",
    colorBackground: "#1B1916",
    colorInputBackground: "#0A0908",
    colorInputText: "#F4EFE6",
    colorText: "#F4EFE6",
    colorTextSecondary: "#ACA395",
    colorNeutral: "#413B33",
    borderRadius: "4px",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider afterSignOutUrl="/" appearance={clerkAppearance}>
      <html
        lang="en"
        className={`${fraunces.variable} ${hankenGrotesk.variable} ${ibmPlexMono.variable}`}
      >
        <body className="font-sans antialiased bg-background text-foreground">
          <TRPCProvider>
            <Toaster
              theme="dark"
              toastOptions={{
                className:
                  "!bg-[#1B1916] !text-[#F4EFE6] !border !border-[#D4A853]/35 !border-l-[3px] !border-l-[#E85D2A] !rounded-sm",
              }}
            />
            {children}
          </TRPCProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
