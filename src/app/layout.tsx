import type { Metadata } from "next";
import "./globals.css";
import { SITE_NAME, SITE_FULL_NAME, SITE_DESCRIPTION } from "@/lib/constants";

export const metadata: Metadata = {
  title: {
    default: `${SITE_NAME} | ${SITE_FULL_NAME}`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: ['İSTOKDEF', 'Tokat', 'Tokatlılar', 'Dernek', 'Federasyon', 'İstanbul', 'Hemşehri'],
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    siteName: SITE_FULL_NAME,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_FULL_NAME,
    url: 'https://istokdef.org',
    logo: 'https://istokdef.org/logo.png',
    description: SITE_DESCRIPTION,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'İstanbul',
      addressCountry: 'TR',
    },
    sameAs: [
      'https://facebook.com/istokdef',
      'https://instagram.com/istokdef',
      'https://twitter.com/istokdef',
    ],
  };

  return (
    <html lang="tr" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
