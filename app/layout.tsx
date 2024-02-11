import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import Newsletter from "@/components/shared/Newsletter";
import Footer from "@/components/shared/footer/Footer";
import BackToTop from "@/components/shared/BackToTop";
import { Toaster } from "@/components/ui/toaster";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-archivo",
});

export const metadata: Metadata = {
  title: "Graceland Psychiatry",
  openGraph: {
    title: "Graceland Psychiatry",
    url: "https://gracelandpsychiatry.vercel.app/",
    siteName: "Graceland Psychiatry",
    images: {
      url: "https://res.cloudinary.com/demw7uh0v/image/upload/v1707689030/Graceland%20Psychiatry%20web%20design/icon%20folder/studio-cd44e52f656df813746bb8bb5f793fe7-5xto9wz0_cekeud.jpg",
      width: 1200,
      height: 630,
    },
    locale: "en_US",
    type: "website",
  },
  description:
    "Graceland Psychiatry is a team of Physician Psychiatrists, Physician Assistants, Psychiatric Nurse Practitioners and Nurses led by Femi Popoola, MD, MS.",
  // icons: {
  //   icon: "/assets/images/site-logo.svg",
  // },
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
        {children}
        <Newsletter />
        <BackToTop />
        <Footer />
      </body>
    </html>
  );
}
