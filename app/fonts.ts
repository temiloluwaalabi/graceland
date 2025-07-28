import { Archivo, Mitr } from "next/font/google";

export const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
});

export const MlTR = Mitr({
  subsets: ["latin"],
  variable: "--font-mitr",
  weight: ["200", "300", "400", "500", "600", "700"],
});
