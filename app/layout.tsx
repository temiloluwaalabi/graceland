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
