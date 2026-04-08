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
  return (
    <html lang="tr">
      <body>
        {children}
      </body>
    </html>
  );
}
