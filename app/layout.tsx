import type { Metadata } from "next";
import "./globals.css";
// import Script from "next/script";
import NextTopLoader from "nextjs-toploader";

// import CharmBot from "@/components/cards/charmbot";
import ClientOnly from "@/components/client-only";
import BackToTop from "@/components/shared/BackToTop";
import Footer from "@/components/shared/footer/Footer";
import { Toaster } from "@/components/ui/toaster";

import { archivo, MlTR } from "./fonts";

export const metadata: Metadata = {
  title: "Graceland Psychiatry",
  metadataBase: new URL("https://www.gracelandpsychiatry.com/"),
  keywords: ["Graceland psychiatry", "mental health", "psychaitry"],
  referrer: "origin-when-cross-origin",
  authors: [{ name: "Graceland Psychiatry" }],
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Graceland Psychiatry",
    siteName: "Graceland Psychiatry",
    images: {
      url: "/seo/opengraph.jpg",
      width: 1200,
      height: 630,
      alt: "Opengraph image",
    },
    locale: "en_US",
    type: "website",
  },
  description:
    "Graceland Psychiatry is a team of Physician Psychiatrists, Physician Assistants, Psychiatric Nurse Practitioners and Nurses led by Femi Popoola, MD, MS.",
  robots: {
    index: false,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: false,
      noimageindex: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/assets/images/site-logo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Debug logging
  // console.log("Layout rendering, children type:", typeof children);
  // console.log("Children:", children);

  return (
    <html lang="en" suppressHydrationWarning={true}>
      {/* <head>
        <Script
          nonce="XUENAJFW"
          src="/charmbot.js"
          strategy="afterInteractive"
          data-test="script"
        />
      </head> */}
      {/* <body className={inter.className}>{children}</body> */}
      <body className={`${archivo.variable} ${MlTR.variable} antialiased`}>
        <Toaster />
        <NextTopLoader />
        <ClientOnly>
          {children}
          <BackToTop />
          <Footer />
        </ClientOnly>
      </body>
    </html>
  );
}
