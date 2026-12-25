import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "./lib/i18n";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { SEO_DESCRIPTION, SEO_KEYWORDS, SEO_TITLE } from "./lib/data";

export const metadata: Metadata = {
  title: { default: SEO_TITLE, template: "%s | CreditSaar" },
  description: SEO_DESCRIPTION,
  keywords: SEO_KEYWORDS,
  applicationName: "CreditSaar",
  openGraph: { type: "website", siteName: "CreditSaar", locale: "en_IN" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Anek+Latin:wght@400..800&family=Anek+Devanagari:wght@400..800&family=Anek+Bangla:wght@400..800&family=Anek+Gujarati:wght@400..800&family=Anek+Gurmukhi:wght@400..800&family=Anek+Tamil:wght@400..800&family=Anek+Telugu:wght@400..800&family=Anek+Kannada:wght@400..800&family=Anek+Malayalam:wght@400..800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <LanguageProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
