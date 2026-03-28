import type { Metadata, Viewport } from "next";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import "./globals.css";
import MotionProvider from "@/components/MotionProvider";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dm-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Luis · Software Engineer",
  description:
    "Luis Ortega — MS CS student at Stevens Institute of Technology. I build backend systems, cloud-native APIs, and AI-powered applications.",
  openGraph: {
    title: "Luis · Software Engineer",
    description:
      "Backend systems, cloud-native APIs, and AI-powered applications.",
    url: "https://luisortega.dev",
    siteName: "Luis Ortega",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Luis · Software Engineer",
    description:
      "Backend systems, cloud-native APIs, and AI-powered applications.",
  },
  metadataBase: new URL("https://luisortega.dev"),
};

export const viewport: Viewport = {
  themeColor: "#FAF9F7",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" style={{ colorScheme: "light" }}>
      <body
        className={`${dmSans.variable} ${dmSerif.variable} font-sans antialiased bg-bg text-text`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-text focus:text-bg focus:rounded-md focus:text-sm focus:font-medium"
        >
          Skip to content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
