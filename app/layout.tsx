import type { Metadata } from "next";
import "./globals.css";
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
    <html lang="en">
      {/* <body className={inter.className}>{children}</body> */}
      <body className={`${archivo.variable} ${MlTR.variable} antialiased`}>
        <Toaster />
        <NextTopLoader />
        <ClientOnly>
          {children}

          <BackToTop />
          <Footer />
        </ClientOnly>
        {/* <Script id="charmbot-init">
          {`
            window.charmbot = window.charmbot || {};
            window.charmbot.domain = "https://ehr.charmtracker.com";
            window.charmbot.theme = "bluetheme";
            window.charmbot.description = "Welcome!";
            window.charmbot.introduction = "I am your virtual appointment bot to assist you in booking appointment.";
            window.charmbot.info = "Hello! To book an appointment, Click here.";

            var d = document;
            var s = d.createElement("script");
            s.type = "text/javascript";
            s.defer = true;
            s.src = "https://ehr.charmtracker.com/charmbot.do?method=startBot&client_id=ad5573370f326a1adfab451f4d9ceca88dabd11bf8a9c52a246d78dc412256ddda337ce9f6d67fbd8924bd4bfe94cbfe2bdfa19c5df20a87debf17855dc5f624";
            d.getElementsByTagName("head")[0].appendChild(s);
          `}
        </Script> */}
      </body>
    </html>
  );
}
