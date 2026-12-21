import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { buildLanguageAlternates } from '@/lib/guides/site';

const DEFAULT_SITE_URL = 'https://riscala-ai.com';
const SUPPORTED_LOCALES = ['ja', 'en', 'zh'] as const;

function getSiteUrl() {
  const configuredUrl = process.env.NEXT_PUBLIC_APP_URL || process.env.NEXT_PUBLIC_SITE_URL;
  if (!configuredUrl) return DEFAULT_SITE_URL;

  try {
    return new URL(configuredUrl).origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'landing' });

  const title = t('hero.metaTitle');
  const description = t('hero.subtitle');
  const siteUrl = getSiteUrl();
  const canonicalPath = `/${locale}`;
  const canonicalUrl = `${siteUrl}${canonicalPath}`;

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    keywords: t('hero.keywords'),
    authors: [{ name: 'Tom' }],
    openGraph: {
      title,
      description,
      type: 'website',
      url: canonicalUrl,
      locale: locale === 'ja' ? 'ja_JP' : locale === 'zh' ? 'zh_CN' : 'en_US',
      siteName: 'Riscala AI for ISMS',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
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
    alternates: {
      canonical: canonicalPath,
      languages: buildLanguageAlternates(SUPPORTED_LOCALES, ''),
    },
  };
}
