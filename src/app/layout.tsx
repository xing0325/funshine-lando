import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";

// next/font automatically rewrites font URLs for basePath/assetPrefix.
const monaSans = localFont({
  src: "../../public/fonts/67bc6274c5b4108b123aa4d5_MonaSans-VariableFont_wdth_wght.woff2",
  variable: "--font-mona",
  weight: "200 900",
  display: "swap",
});

const brier = localFont({
  src: "../../public/fonts/67b6113a220f85ad6497495a_Brier-Bold.woff2",
  variable: "--font-brier",
  weight: "700",
  display: "swap",
});

export const metadata: Metadata = {
  title: "FCC — FunShine Career Consulting",
  description:
    "FunShine Career Consulting (FCC) — a boutique career agency for top finance, consulting, and tech careers across APAC, North America, and the UK. Reimagined.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${monaSans.variable} ${brier.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-ln-cream font-sans text-ln-olive">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
