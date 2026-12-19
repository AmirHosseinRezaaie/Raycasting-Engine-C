import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://amirhosseinrezaaie.github.io/Raycasting-Engine-C/";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Raycasting Engine | Built from Scratch in C",
  description:
    "Explore a first-person raycasting engine built from scratch in C99 and raylib. Follow the math, inspect the DDA algorithm, and play with a live browser demo.",
  applicationName: "Raycasting Engine Showcase",
  openGraph: {
    title: "Raycasting Engine — From a 2D Grid to a 3D World",
    description: "An interactive journey through a raycasting engine built from scratch in C.",
    type: "website",
    url: siteUrl,
  },
  twitter: { card: "summary_large_image", title: "Raycasting Engine in C", description: "From a 2D grid to a 3D world." },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#101713",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl" data-theme="dark" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
