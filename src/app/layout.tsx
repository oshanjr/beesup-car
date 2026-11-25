import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/components/StoreProvider";
import { QuoteProvider } from "@/components/QuoteProvider";
import { SmoothScroll } from "@/components/SmoothScroll";
import { BackToTop } from "@/components/BackToTop";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: {
    default: "Beesup — Car Sales, Rentals & Rent-to-Own Services in Melbourne",
    template: "%s | Beesup Australia",
  },
  description: SITE_INFO.description,
  icons: {
    icon: "/logo.jpg",
    apple: "/logo.jpg",
  },
  keywords: [
    "Beesup",
    "car sales Melbourne",
    "rent to own cars Australia",
    "car rental Dandenong",
    "car rental Wyndham Vale",
    "used cars Victoria",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-AU" suppressHydrationWarning className="antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Roboto:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-white text-slate-900"
      >
        <SmoothScroll />
        <StoreProvider>
          <QuoteProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <BackToTop />
          </QuoteProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
