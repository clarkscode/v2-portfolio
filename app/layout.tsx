import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { TabTitleProvider } from "@/components/providers/TabTitleProvider";
import "./globals.css";

const satoshi = localFont({
  src: [
    {
      path: "./fonts/Satoshi-Variable.woff2",
      style: "normal",
    },
    {
      path: "./fonts/Satoshi-VariableItalic.woff2",
      style: "italic",
    },
  ],
  variable: "--font-satoshi",
  display: "swap",
});

const geist = localFont({
  src: [
    {
      path: "./fonts/Geist[wght].woff2",
      style: "normal",
    },
    {
      path: "./fonts/Geist-Italic[wght].woff2",
      style: "italic",
    },
  ],
  variable: "--font-geist",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#18181b",
};

export const metadata: Metadata = {
  title: "Jie clark Terec | Portfolio",
  description: "Portfolio of Jie clark Terec - Software Engineer",
  metadataBase: new URL("https://www.jie.codes"),
  openGraph: {
    title: "Jie clark Terec",
    description: "Portfolio",
    siteName: "Jie clark Terec | Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Jie clark Terec - Portfolio",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jie clark Terec",
    description: "Portfolio",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <style
          dangerouslySetInnerHTML={{
            __html: `
              html{background:#18181b;color:#fafafa}
              body{margin:0;background:#18181b;color:#fafafa}
            `,
          }}
        />
      </head>
      <body className={`${satoshi.variable} ${geist.variable} antialiased`}>
        <LenisProvider>
          <TabTitleProvider />
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
