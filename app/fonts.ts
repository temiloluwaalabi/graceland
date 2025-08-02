import { Archivo, Mitr } from "next/font/google";
import localFont from "next/font/local";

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

// export const MonoSans = Mona_Sans({
//   subsets: ["latin"],
//   variable: "--font-mona-sans",
//   weight: ["200", "300", "400", "500", "600", "700"],
// });

export const monaSans = localFont({
  src: [
    // Regular
    {
      path: "./fonts/Mona-Sans-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/Mona-Sans-RegularItalic.ttf",
      weight: "400",
      style: "italic",
    },

    // Light
    {
      path: "./fonts/Mona-Sans-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "./fonts/Mona-Sans-LightItalic.ttf",
      weight: "300",
      style: "italic",
    },

    // UltraLight
    {
      path: "./fonts/Mona-Sans-UltraLightWide.ttf",
      weight: "200",
      style: "normal",
    },
    {
      path: "./fonts/Mona-Sans-UltraLightWideItalic.ttf",
      weight: "200",
      style: "italic",
    },

    // Medium
    {
      path: "./fonts/Mona-Sans-MediumWIde.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/Mona-Sans-MediumWideItalic.ttf",
      weight: "500",
      style: "italic",
    },

    // SemiBold
    {
      path: "./fonts/Mona-Sans-SemiBoldWide.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/Mona-Sans-SemiBoldWideItalic.ttf",
      weight: "600",
      style: "italic",
    },

    // Bold
    {
      path: "./fonts/Mona-Sans-BoldWide.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/Mona-Sans-BoldWideItalic.ttf",
      weight: "700",
      style: "italic",
    },

    // ExtraBold
    {
      path: "./fonts/Mona-Sans-ExtraBoldWide.ttf",
      weight: "800",
      style: "normal",
    },
    {
      path: "./fonts/Mona-Sans-ExtraBoldWideItalic.ttf",
      weight: "800",
      style: "italic",
    },

    // Black
    {
      path: "./fonts/Mona-Sans-BlackWide.ttf",
      weight: "900",
      style: "normal",
    },
    {
      path: "./fonts/Mona-Sans-BlackWideItalic.ttf",
      weight: "900",
      style: "italic",
    },
  ],
  display: "swap",
  variable: "--font-mona-sans",
});
