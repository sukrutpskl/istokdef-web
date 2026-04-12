import { Metadata } from 'next';
import { SITE_NAME, SITE_FULL_NAME, SITE_DESCRIPTION } from '@/lib/constants';

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  slug?: string;
  type?: 'website' | 'article';
}

export function generatePageMetadata({
  title,
  description,
  image,
  slug,
  type = 'website'
}: SEOProps): Metadata {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | ${SITE_FULL_NAME}`;
  const fullDescription = description || SITE_DESCRIPTION;
  const url = `https://istokdef.org${slug ? `/${slug}` : ''}`;
  const ogImage = image || '/og-image.jpg'; // Ensure this default image exists

  return {
    title: fullTitle,
    description: fullDescription,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description: fullDescription,
      url: url,
      siteName: SITE_FULL_NAME,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
      locale: 'tr_TR',
      type: type,
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: fullDescription,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}
