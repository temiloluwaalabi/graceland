import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import Newsletter from "@/components/shared/Newsletter";
import Footer from "@/components/shared/footer/Footer";
import BackToTop from "@/components/shared/BackToTop";
import { Toaster } from "@/components/ui/toaster";
import NextTopLoader from "nextjs-toploader";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-archivo",
});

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
  return (
    <html lang="en">
      {/* <body className={inter.className}>{children}</body> */}
      <body className={`${archivo.variable}`}>
        <Toaster />
        <NextTopLoader />
        {children}
        <Newsletter />
        <BackToTop />
        <Footer />
      </body>
    </html>
  );
}
